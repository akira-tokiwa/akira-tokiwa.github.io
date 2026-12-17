import { useEffect, useRef } from 'react'

interface Props {
  showBones: boolean
  paused: boolean
  label: string
}

/*
 * A Johansson point-light walker drawn into a star field.
 * Joint indices (walking to the right):
 * 0 head, 1 neck, 2-4 near arm, 5-7 far arm, 8 pelvis, 9-11 near leg, 12-14 far leg.
 */
const BONES = [
  0, 1, 1, 2, 2, 3, 3, 4, 1, 5, 5, 6, 6, 7, 1, 8, 8, 9, 9, 10, 10, 11, 8, 12, 12, 13, 13, 14,
]
const IS_FAR = [0, 0, 0, 0, 0, 1, 1, 1, 0, 0, 0, 0, 1, 1, 1]
const JOINTS = 15
const TAU = Math.PI * 2

// Body proportions (fraction of height) and a three-quarter view.
const L = { torso: 0.3, neckHead: 0.11, upperArm: 0.16, forearm: 0.15, thigh: 0.245, shin: 0.245 }
const SHOULDER_Z = 0.1
const HIP_Z = 0.065
const COS_YAW = Math.cos(0.42)
const SIN_YAW = Math.sin(0.42)
const ELEVATION = 0.16
const STRIDE_HZ = 0.85
const STATIC_PHASE = 0.9
const ASSEMBLE_MS = 1900
const STAGGER_MS = 45
const ALPHA_BUCKETS = 6

/** Writes 15 projected joints (x, y pairs, body-height units, pelvis at origin) into `out`. */
function pose(phase: number, out: Float64Array) {
  const bob = -0.014 * Math.cos(2 * phase)
  const sway = 0.012 * Math.sin(phase)
  const twist = 0.03 * Math.sin(phase)
  const neckX = 0.025
  const neckY = bob - L.torso

  let i = 0
  const put = (x: number, y: number, z: number) => {
    out[i++] = x * COS_YAW + z * SIN_YAW
    out[i++] = y - z * ELEVATION
  }
  const arm = (sx: number, sy: number, sz: number, p: number) => {
    const a = -0.4 * Math.sin(p)
    const bend = 0.22 + 0.28 * Math.max(0, -Math.sin(p))
    const ex = sx + L.upperArm * Math.sin(a)
    const ey = sy + L.upperArm * Math.cos(a)
    put(sx, sy, sz)
    put(ex, ey, sz)
    put(ex + L.forearm * Math.sin(a + bend), ey + L.forearm * Math.cos(a + bend), sz)
  }
  const leg = (hx: number, hy: number, hz: number, p: number) => {
    const thigh = 0.46 * Math.sin(p)
    const shin = thigh - (0.08 + 0.78 * Math.max(0, Math.cos(p)) ** 1.5)
    const kx = hx + L.thigh * Math.sin(thigh)
    const ky = hy + L.thigh * Math.cos(thigh)
    put(hx, hy, hz)
    put(kx, ky, hz)
    put(kx + L.shin * Math.sin(shin), ky + L.shin * Math.cos(shin), hz)
  }

  put(neckX + 0.015, neckY - L.neckHead, sway * 0.5) // head
  put(neckX, neckY, sway * 0.5) // neck
  // Arms swing opposite to the leg on the same side; shoulders counter-rotate.
  arm(neckX - twist, neckY + 0.03, sway * 0.5 + SHOULDER_Z, phase)
  arm(neckX + twist, neckY + 0.03, sway * 0.5 - SHOULDER_Z, phase + Math.PI)
  put(0, bob, sway) // pelvis
  leg(twist, bob, sway + HIP_Z, phase)
  leg(-twist, bob, sway - HIP_Z, phase + Math.PI)
}

function mulberry32(seed: number) {
  let a = seed
  return () => {
    a = (a + 0x6d2b79f5) | 0
    let t = Math.imul(a ^ (a >>> 15), 1 | a)
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}

interface Stars {
  count: number
  u: Float32Array // normalised position
  v: Float32Array
  x: Float32Array // pixel position (recomputed on resize)
  y: Float32Array
  r: Float32Array
  base: Float32Array
  tw: Float32Array
  speed: Float32Array
}

function makeStars(count: number): Stars {
  const rand = mulberry32(20200401)
  const s: Stars = {
    count,
    u: new Float32Array(count),
    v: new Float32Array(count),
    x: new Float32Array(count),
    y: new Float32Array(count),
    r: new Float32Array(count),
    base: new Float32Array(count),
    tw: new Float32Array(count),
    speed: new Float32Array(count),
  }
  for (let i = 0; i < count; i++) {
    s.u[i] = rand()
    s.v[i] = rand()
    s.r[i] = 0.35 + rand() ** 3 * 1.4
    s.base[i] = 0.2 + rand() * 0.5
    s.tw[i] = rand() * TAU
    s.speed[i] = 0.4 + rand() * 1.4
  }
  return s
}

const MAX_STARS = 420
const easeOutCubic = (t: number) => 1 - (1 - Math.min(1, Math.max(0, t))) ** 3

export function PointLightWalker({ showBones, paused, label }: Props) {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const bonesRef = useRef(showBones)
  const pausedRef = useRef(paused)
  const syncRef = useRef<() => void>(() => {})

  useEffect(() => {
    bonesRef.current = showBones
    pausedRef.current = paused
    syncRef.current()
  }, [showBones, paused])

  useEffect(() => {
    const canvas = canvasRef.current
    const ctx = canvas?.getContext('2d')
    if (!canvas || !ctx) return

    const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)')
    let reduceMotion = motionQuery.matches
    let ink = '#15213a'
    let signal = '#c63a2a'
    let width = 0
    let height = 0
    const stars = makeStars(MAX_STARS)
    let starCount = 0
    const body = new Float64Array(JOINTS * 2)
    const pts = new Float64Array(JOINTS * 2)
    const from = new Float64Array(JOINTS * 2)
    let raf = 0
    let last = 0
    let clock = 0
    let assemble = reduceMotion ? ASSEMBLE_MS : 0
    let visible = true

    const readColors = () => {
      const css = getComputedStyle(canvas)
      ink = css.getPropertyValue('--ink').trim() || ink
      signal = css.getPropertyValue('--signal').trim() || signal
    }

    const resize = (w: number, h: number) => {
      if (w < 1 || h < 1) {
        width = 0
        height = 0
        return false
      }
      const dpr = Math.min(window.devicePixelRatio || 1, 2)
      if (w === width && h === height && canvas.width === Math.round(w * dpr)) return true
      width = w
      height = h
      canvas.width = Math.round(w * dpr)
      canvas.height = Math.round(h * dpr)
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      starCount = Math.max(1, Math.min(MAX_STARS, Math.round((w * h) / 1500)))
      for (let i = 0; i < starCount; i++) {
        stars.x[i] = stars.u[i] * w
        stars.y[i] = stars.v[i] * h
      }
      // Each joint starts at a star and flies into place.
      const rand = mulberry32(7)
      for (let j = 0; j < JOINTS; j++) {
        const k = Math.floor(rand() * starCount)
        from[j * 2] = stars.x[k]
        from[j * 2 + 1] = stars.y[k]
      }
      return true
    }

    const draw = (now: number) => {
      if (!width) return
      ctx.clearRect(0, 0, width, height)

      // Star field, batched into a few alpha buckets to keep draw calls low.
      const t = now * 0.001
      ctx.fillStyle = ink
      for (let b = 0; b < ALPHA_BUCKETS; b++) {
        ctx.globalAlpha = (b + 0.5) / ALPHA_BUCKETS * 0.7
        ctx.beginPath()
        for (let i = 0; i < starCount; i++) {
          const a = reduceMotion ? stars.base[i] : stars.base[i] * (0.65 + 0.35 * Math.sin(stars.tw[i] + t * stars.speed[i]))
          if (Math.min(ALPHA_BUCKETS - 1, Math.floor((a / 0.7) * ALPHA_BUCKETS)) !== b) continue
          const x = stars.x[i]
          const y = stars.y[i]
          ctx.moveTo(x + stars.r[i], y)
          ctx.arc(x, y, stars.r[i], 0, TAU)
        }
        ctx.fill()
      }

      // Walker
      const H = Math.min(height * 0.66, width * 0.95)
      const cx = width * 0.5
      const cy = height * 0.5 + H * 0.02
      pose(reduceMotion ? STATIC_PHASE : clock * TAU * STRIDE_HZ, body)
      const span = ASSEMBLE_MS - JOINTS * STAGGER_MS
      for (let j = 0; j < JOINTS; j++) {
        const k = easeOutCubic((assemble - j * STAGGER_MS) / span)
        const tx = cx + body[j * 2] * H
        const ty = cy + body[j * 2 + 1] * H
        pts[j * 2] = from[j * 2] + (tx - from[j * 2]) * k
        pts[j * 2 + 1] = from[j * 2 + 1] + (ty - from[j * 2 + 1]) * k
      }
      const assembled = easeOutCubic(assemble / ASSEMBLE_MS)

      if (bonesRef.current) {
        ctx.strokeStyle = ink
        ctx.lineWidth = 1.25
        ctx.lineCap = 'round'
        for (const far of [1, 0]) {
          ctx.globalAlpha = (far ? 0.4 : 0.6) * assembled
          ctx.beginPath()
          for (let k = 0; k < BONES.length; k += 2) {
            const a = BONES[k]
            const b = BONES[k + 1]
            if ((IS_FAR[a] || IS_FAR[b]) !== far) continue
            ctx.moveTo(pts[a * 2], pts[a * 2 + 1])
            ctx.lineTo(pts[b * 2], pts[b * 2 + 1])
          }
          ctx.stroke()
        }
      }

      ctx.fillStyle = signal
      const scale = H / 420 + 0.4
      for (const far of [1, 0]) {
        const r = (far ? 2.5 : 3.2) * scale
        ctx.globalAlpha = (far ? 0.1 : 0.16) * assembled
        ctx.beginPath()
        for (let j = 0; j < JOINTS; j++) {
          if (IS_FAR[j] !== far) continue
          ctx.moveTo(pts[j * 2] + r * 2.3, pts[j * 2 + 1])
          ctx.arc(pts[j * 2], pts[j * 2 + 1], r * 2.3, 0, TAU)
        }
        ctx.fill()
        ctx.globalAlpha = far ? 0.8 : 1
        ctx.beginPath()
        for (let j = 0; j < JOINTS; j++) {
          if (IS_FAR[j] !== far) continue
          ctx.moveTo(pts[j * 2] + r, pts[j * 2 + 1])
          ctx.arc(pts[j * 2], pts[j * 2 + 1], r, 0, TAU)
        }
        ctx.fill()
      }
      ctx.globalAlpha = 1
    }

    const tick = (now: number) => {
      const dt = Math.min(0.05, (now - last) / 1000)
      last = now
      clock += dt
      assemble = Math.min(ASSEMBLE_MS, assemble + dt * 1000)
      draw(now)
      raf = requestAnimationFrame(tick)
    }

    const stop = () => {
      cancelAnimationFrame(raf)
      raf = 0
    }
    // Run only while motion is allowed, unpaused, on screen, and the tab is visible.
    const sync = () => {
      const shouldRun = !reduceMotion && !pausedRef.current && visible && !document.hidden && width > 0
      if (shouldRun && !raf) {
        last = performance.now()
        raf = requestAnimationFrame(tick)
      } else if (!shouldRun) {
        stop()
        draw(performance.now())
      }
    }
    syncRef.current = sync

    readColors()
    resize(canvas.clientWidth, canvas.clientHeight)
    draw(performance.now())
    sync()

    const ro = new ResizeObserver(([entry]) => {
      const { width: w, height: h } = entry.contentRect
      if (resize(w, h)) draw(performance.now())
      sync()
    })
    ro.observe(canvas)

    const io = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting
      sync()
    })
    io.observe(canvas)

    const themeObserver = new MutationObserver(() => {
      readColors()
      draw(performance.now())
    })
    themeObserver.observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] })

    const onMotionChange = () => {
      reduceMotion = motionQuery.matches
      if (reduceMotion) assemble = ASSEMBLE_MS
      sync()
    }
    motionQuery.addEventListener('change', onMotionChange)
    document.addEventListener('visibilitychange', sync)

    return () => {
      stop()
      ro.disconnect()
      io.disconnect()
      themeObserver.disconnect()
      motionQuery.removeEventListener('change', onMotionChange)
      document.removeEventListener('visibilitychange', sync)
      syncRef.current = () => {}
    }
  }, [])

  return <canvas ref={canvasRef} className="walker-canvas" role="img" aria-label={label} />
}
