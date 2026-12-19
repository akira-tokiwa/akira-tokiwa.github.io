import loadMujoco, { type MainModule, type MjData, type MjModel } from 'mujoco-js'
import { useEffect, useImperativeHandle, useRef, useState, type Ref } from 'react'
import * as THREE from 'three'
import { computeG1Control, G1_MJCF, setInitialG1Pose, type G1BodyIds, type GaitMode } from '../data/g1Simulation'

export interface MujocoG1Handle {
  pushTorso: () => void
  reset: () => void
}

interface Props {
  gait: GaitMode
  paused: boolean
  label: string
  loadingText: string
  errorText: string
  controlRef?: Ref<MujocoG1Handle>
}

// Cache the initialized MuJoCo WASM runtime across remounts so switching modes is instant.
let mujocoPromise: Promise<MainModule> | null = null
function getMujoco(): Promise<MainModule> {
  if (!mujocoPromise) mujocoPromise = loadMujoco()
  return mujocoPromise
}

// Major joint indices (in model.njnt, skipping 0=freejoint and compound waist/hip axes)
// used to render H-alpha joint markers matching the point-light walker aesthetic.
const MARKER_JOINTS = [1, 4, 6, 7, 9, 10, 13, 14, 16, 19, 20]

// Cycled disturbance directions (in Newtons) for "Push torso"
const PUSH_VECTORS: [number, number, number][] = [
  [74, 18, 0],
  [-16, 68, 0],
  [-72, -15, 0],
  [22, -68, 0],
]

export default function MujocoG1Viewer({
  gait,
  paused,
  label,
  loadingText,
  errorText,
  controlRef,
}: Props) {
  const hostRef = useRef<HTMLDivElement>(null)
  const hudRef = useRef<HTMLDivElement>(null)
  const gaitRef = useRef<GaitMode>(gait)
  const pausedRef = useRef(paused)
  const actionsRef = useRef<MujocoG1Handle>({ pushTorso: () => {}, reset: () => {} })
  const [status, setStatus] = useState<'loading' | 'ready' | 'error'>('loading')

  useImperativeHandle(controlRef, () => ({
    pushTorso: () => actionsRef.current.pushTorso(),
    reset: () => actionsRef.current.reset(),
  }))

  useEffect(() => {
    gaitRef.current = gait
    pausedRef.current = paused
  }, [gait, paused])

  useEffect(() => {
    let cancelled = false
    const host = hostRef.current
    if (!host) return

    let renderer: THREE.WebGLRenderer | null = null
    let model: MjModel | null = null
    let data: MjData | null = null
    let raf = 0
    let ro: ResizeObserver | null = null
    let io: IntersectionObserver | null = null
    let themeObserver: MutationObserver | null = null
    const disposables: { dispose: () => void }[] = []

    const boot = async () => {
      try {
        const mj = await getMujoco()
        if (cancelled) return

        // Mount virtual filesystem once
        const fs = mj.FS as unknown as {
          analyzePath?: (p: string) => { exists: boolean }
          mkdir: (p: string) => void
          mount: (type: unknown, opts: object, dir: string) => void
          writeFile: (p: string, content: string) => void
        }
        try {
          fs.mkdir('/g1sim')
          fs.mount((mj as unknown as { MEMFS: unknown }).MEMFS, { root: '.' }, '/g1sim')
        } catch {
          /* already mounted */
        }
        fs.writeFile('/g1sim/g1.xml', G1_MJCF)

        model = mj.MjModel.loadFromXML('/g1sim/g1.xml')
        if (!model) throw new Error('MjModel.loadFromXML returned null')
        data = new mj.MjData(model)

        const bodyObj = mj.mjtObj.mjOBJ_BODY.value
        const ids: G1BodyIds = {
          pelvis: mj.mj_name2id(model, bodyObj, 'pelvis'),
          torso: mj.mj_name2id(model, bodyObj, 'torso'),
          lFoot: mj.mj_name2id(model, bodyObj, 'l_foot'),
          rFoot: mj.mj_name2id(model, bodyObj, 'r_foot'),
        }
        const geomObj = mj.mjtObj.mjOBJ_GEOM.value
        const accentGeoms = new Set([
          mj.mj_name2id(model, geomObj, 'chest_visor'),
          mj.mj_name2id(model, geomObj, 'head_visor'),
        ])
        const drumGeoms = new Set(
          [
            'pelvis_drum_l',
            'pelvis_drum_r',
            'waist_cyl',
            'sh_drum_l',
            'sh_drum_r',
            'neck_cyl',
            'head_lidar_drum',
            'l_elbow_drum',
            'r_elbow_drum',
            'l_knee_drum',
            'r_knee_drum',
            'l_ank_drum',
            'r_ank_drum',
            'l_foot_sole',
            'r_foot_sole',
          ].map((n) => mj.mj_name2id(model!, geomObj, n)),
        )

        setInitialG1Pose(data.qpos, data.qvel, data.ctrl)
        mj.mj_forward(model, data)

        // Three.js Z-up scene matching MuJoCo world coordinates 1:1
        const scene = new THREE.Scene()
        const camera = new THREE.PerspectiveCamera(36, 0.8, 0.08, 30)
        camera.up.set(0, 0, 1)

        renderer = new THREE.WebGLRenderer({ antialias: true, alpha: false, powerPreference: 'high-performance' })
        renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2))
        renderer.shadowMap.enabled = true
        renderer.shadowMap.type = THREE.PCFSoftShadowMap
        renderer.domElement.className = 'walker-canvas mujoco-canvas'
        renderer.domElement.setAttribute('role', 'img')
        renderer.domElement.setAttribute('aria-label', label)
        host.innerHTML = ''
        host.appendChild(renderer.domElement)

        // Lighting
        const hemi = new THREE.HemisphereLight(0xffffff, 0x8d959e, 1.05)
        hemi.position.set(0, 0, 4)
        scene.add(hemi)

        const keyLight = new THREE.DirectionalLight(0xffffff, 1.35)
        keyLight.position.set(2.4, -2.2, 3.6)
        keyLight.castShadow = true
        keyLight.shadow.mapSize.set(1024, 1024)
        keyLight.shadow.camera.near = 0.5
        keyLight.shadow.camera.far = 9
        const d = 1.4
        keyLight.shadow.camera.left = -d
        keyLight.shadow.camera.right = d
        keyLight.shadow.camera.top = d
        keyLight.shadow.camera.bottom = -d
        keyLight.shadow.bias = -0.0008
        scene.add(keyLight)

        const rimLight = new THREE.DirectionalLight(0xffffff, 0.45)
        rimLight.position.set(-2.0, 2.2, 1.8)
        scene.add(rimLight)

        // Materials driven by CSS theme tokens (--plate-deep, --ink, --rule, --signal)
        const bodyMat = new THREE.MeshStandardMaterial({ roughness: 0.44, metalness: 0.22 })
        const drumMat = new THREE.MeshStandardMaterial({ roughness: 0.58, metalness: 0.32 })
        const visorMat = new THREE.MeshBasicMaterial()
        const jointMat = new THREE.MeshBasicMaterial({ depthTest: false, transparent: true, opacity: 0.9 })
        const arrowMat = new THREE.MeshBasicMaterial()
        const shadowMat = new THREE.ShadowMaterial({ opacity: 0.16 })
        disposables.push(bodyMat, drumMat, visorMat, jointMat, arrowMat, shadowMat)

        // Ground shadow receiver + scientific coordinate grid on XY plane (z = 0)
        const groundGeo = new THREE.PlaneGeometry(10, 10)
        const ground = new THREE.Mesh(groundGeo, shadowMat)
        ground.receiveShadow = true
        scene.add(ground)
        disposables.push(groundGeo)

        const grid = new THREE.GridHelper(3.2, 16, 0x888888, 0xbbbbbb)
        grid.rotation.x = Math.PI / 2
        grid.position.z = 0.001
        scene.add(grid)
        disposables.push(grid.geometry, grid.material as THREE.Material)

        const readThemeColors = () => {
          const css = getComputedStyle(host)
          const bg = css.getPropertyValue('--plate-deep').trim() || '#e3e6df'
          const ink = css.getPropertyValue('--ink').trim() || '#15213a'
          const rule = css.getPropertyValue('--rule').trim() || '#c7cdc4'
          const signal = css.getPropertyValue('--signal').trim() || '#c63a2a'
          const isDark = document.documentElement.dataset.theme === 'dark'

          scene.background = new THREE.Color(bg)
          // Two-tone anodized G1 shell + dark graphite QDD actuator drums
          bodyMat.color.set(isDark ? '#c6cfdd' : '#2d3d5e')
          drumMat.color.set(isDark ? '#465269' : '#141d31')
          visorMat.color.set(signal)
          jointMat.color.set(signal)
          arrowMat.color.set(signal)
          shadowMat.opacity = isDark ? 0.38 : 0.15

          const gridMats = Array.isArray(grid.material) ? grid.material : [grid.material]
          for (const gm of gridMats) {
            ;(gm as THREE.LineBasicMaterial).color.set(rule)
            gm.transparent = true
            gm.opacity = isDark ? 0.45 : 0.65
          }
          ;(hemi.groundColor as THREE.Color).set(ink)
        }
        readThemeColors()

        // Build Three.js meshes for every non-plane MuJoCo geom
        const geomMeshes: { index: number; mesh: THREE.Mesh }[] = []
        for (let g = 0; g < model.ngeom; g++) {
          const type = model.geom_type[g]
          if (type === 0) continue // skip floor plane
          const s0 = model.geom_size[g * 3]
          const s1 = model.geom_size[g * 3 + 1]
          const s2 = model.geom_size[g * 3 + 2]

          let geo: THREE.BufferGeometry
          if (type === 2) {
            geo = new THREE.SphereGeometry(s0, 18, 14)
          } else if (type === 3) {
            geo = new THREE.CapsuleGeometry(s0, s1 * 2, 8, 16)
            geo.rotateX(Math.PI / 2) // align Three +Y capsule with MuJoCo +Z
          } else if (type === 5) {
            geo = new THREE.CylinderGeometry(s0, s0, s1 * 2, 18)
            geo.rotateX(Math.PI / 2)
          } else {
            geo = new THREE.BoxGeometry(s0 * 2, s1 * 2, s2 * 2)
          }
          disposables.push(geo)

          const mat = accentGeoms.has(g) ? visorMat : drumGeoms.has(g) ? drumMat : bodyMat
          const mesh = new THREE.Mesh(geo, mat)
          mesh.castShadow = true
          mesh.receiveShadow = true
          mesh.matrixAutoUpdate = false
          scene.add(mesh)
          geomMeshes.push({ index: g, mesh })
        }

        // H-alpha joint dots rendered as a crisp overlay echoing the 15-dot point-light walker
        const dotGeo = new THREE.SphereGeometry(0.014, 12, 10)
        disposables.push(dotGeo)
        const jointDots = MARKER_JOINTS.map(() => {
          const m = new THREE.Mesh(dotGeo, jointMat)
          m.renderOrder = 2
          scene.add(m)
          return m
        })

        // Solid 3D force-impulse vector mesh (Cylinder shaft + Cone head, visible across all GPUs)
        const forceArrow = new THREE.Group()
        const shaftGeo = new THREE.CylinderGeometry(0.01, 0.01, 0.3, 12)
        shaftGeo.translate(0, 0.15, 0)
        const coneGeo = new THREE.ConeGeometry(0.028, 0.08, 14)
        coneGeo.translate(0, 0.34, 0)
        disposables.push(shaftGeo, coneGeo)
        forceArrow.add(new THREE.Mesh(shaftGeo, arrowMat), new THREE.Mesh(coneGeo, arrowMat))
        forceArrow.visible = false
        scene.add(forceArrow)

        // Interactive orbit camera state
        let camAzimuth = 0.62 // three-quarter front-right view
        let camElevation = 0.22
        let camDist = 2.05
        const camTarget = new THREE.Vector3(0, 0, 0.66)

        let dragging = false
        let lastX = 0
        let lastY = 0
        const dom = renderer.domElement
        const onPointerDown = (e: PointerEvent) => {
          dragging = true
          lastX = e.clientX
          lastY = e.clientY
          dom.setPointerCapture(e.pointerId)
        }
        const onPointerMove = (e: PointerEvent) => {
          if (!dragging) return
          const dx = e.clientX - lastX
          const dy = e.clientY - lastY
          lastX = e.clientX
          lastY = e.clientY
          camAzimuth -= dx * 0.008
          camElevation = Math.max(-0.08, Math.min(1.05, camElevation + dy * 0.006))
        }
        const onPointerUp = (e: PointerEvent) => {
          dragging = false
          if (dom.hasPointerCapture(e.pointerId)) dom.releasePointerCapture(e.pointerId)
        }
        const onWheel = (e: WheelEvent) => {
          e.preventDefault()
          camDist = Math.max(1.25, Math.min(3.4, camDist + e.deltaY * 0.0015))
        }
        dom.addEventListener('pointerdown', onPointerDown)
        dom.addEventListener('pointermove', onPointerMove)
        dom.addEventListener('pointerup', onPointerUp)
        dom.addEventListener('pointercancel', onPointerUp)
        dom.addEventListener('wheel', onWheel, { passive: false })

        // Disturbance state
        let pushStepsLeft = 0
        let pushIdx = 0
        let pushVec: [number, number, number] = [0, 0, 0]
        let fallenTimer = 0
        let simSteps = 0

        const resetSim = () => {
          if (!model || !data) return
          mj.mj_resetData(model, data)
          setInitialG1Pose(data.qpos, data.qvel, data.ctrl)
          mj.mj_forward(model, data)
          pushStepsLeft = 0
          fallenTimer = 0
          simSteps = 0
          forceArrow.visible = false
        }

        const pushTorso = () => {
          pushVec = PUSH_VECTORS[pushIdx % PUSH_VECTORS.length]
          pushIdx++
          pushStepsLeft = 68 // 136 ms @ 500 Hz (~10 N*s impulse)
        }

        actionsRef.current = { pushTorso, reset: resetSim }

        const mat4 = new THREE.Matrix4()
        const pushDir = new THREE.Vector3()
        const upY = new THREE.Vector3(0, 1, 0)
        const arrowQuat = new THREE.Quaternion()

        const syncSceneFromMujoco = () => {
          if (!model || !data || !renderer) return
          const gx = data.geom_xpos as Float64Array
          const gm = data.geom_xmat as Float64Array
          for (const { index: g, mesh } of geomMeshes) {
            const p = g * 3
            const m = g * 9
            mat4.set(
              gm[m], gm[m + 1], gm[m + 2], gx[p],
              gm[m + 3], gm[m + 4], gm[m + 5], gx[p + 1],
              gm[m + 6], gm[m + 7], gm[m + 8], gx[p + 2],
              0, 0, 0, 1,
            )
            mesh.matrix.copy(mat4)
          }

          const xa = data.xanchor as Float64Array
          for (let i = 0; i < MARKER_JOINTS.length; i++) {
            const j = MARKER_JOINTS[i] * 3
            jointDots[i].position.set(xa[j], xa[j + 1], xa[j + 2])
          }
          const xp = data.xpos as Float64Array

          if (pushStepsLeft > 0) {
            const tx = xp[ids.torso * 3]
            const ty = xp[ids.torso * 3 + 1]
            const tz = xp[ids.torso * 3 + 2] + 0.16
            pushDir.set(pushVec[0], pushVec[1], pushVec[2]).normalize()
            forceArrow.position.set(tx - pushDir.x * 0.44, ty - pushDir.y * 0.44, tz)
            arrowQuat.setFromUnitVectors(upY, pushDir)
            forceArrow.quaternion.copy(arrowQuat)
            forceArrow.visible = true
          } else {
            forceArrow.visible = false
          }

          // Smoothly track horizontal CoM so camera keeps G1 framed
          const com = data.subtree_com as Float64Array
          camTarget.x += (com[ids.pelvis * 3] - camTarget.x) * 0.08
          camTarget.y += (com[ids.pelvis * 3 + 1] - camTarget.y) * 0.08
          camTarget.z = 0.62

          const ce = Math.cos(camElevation)
          camera.position.set(
            camTarget.x + camDist * ce * Math.cos(camAzimuth),
            camTarget.y - camDist * ce * Math.sin(camAzimuth),
            camTarget.z + camDist * Math.sin(camElevation),
          )
          camera.lookAt(camTarget)
          renderer.render(scene, camera)

          if (hudRef.current) {
            const z = com[ids.pelvis * 3 + 2].toFixed(2)
            hudRef.current.textContent = `MuJoCo WASM · 500 Hz · CoM ${z} m · ${data.ncon} contacts`
          }
        }

        const resize = () => {
          if (!renderer || !host) return
          const w = host.clientWidth
          const h = host.clientHeight
          if (w < 2 || h < 2) return
          camera.aspect = w / h
          camera.updateProjectionMatrix()
          renderer.setSize(w, h, false)
          syncSceneFromMujoco()
        }
        resize()

        let visible = true
        let lastTs = performance.now()
        let accum = 0
        const dt = 0.002 // 500 Hz MuJoCo timestep

        const loop = (now: number) => {
          if (cancelled || !model || !data) return
          const frameDt = Math.min(0.05, (now - lastTs) / 1000)
          lastTs = now

          if (!pausedRef.current) {
            accum += frameDt
            let substeps = 0
            while (accum >= dt && substeps < 30) {
              if (simSteps % 10 === 0) {
                computeG1Control(
                  data.qpos,
                  data.qvel,
                  data.ctrl,
                  data.subtree_com,
                  data.xpos,
                  ids,
                  data.time,
                  gaitRef.current,
                )
              }
              data.xfrc_applied.fill(0)
              if (pushStepsLeft > 0) {
                const base = ids.torso * 6
                data.xfrc_applied[base] = pushVec[0]
                data.xfrc_applied[base + 1] = pushVec[1]
                data.xfrc_applied[base + 2] = pushVec[2]
                pushStepsLeft--
              }
              mj.mj_step(model, data)
              simSteps++
              accum -= dt
              substeps++
            }

            // Auto-recover if repeated pushes knock the robot onto the floor
            if (data.qpos[2] < 0.32) {
              fallenTimer += frameDt
              if (fallenTimer > 1.3) resetSim()
            } else {
              fallenTimer = 0
            }
          }

          syncSceneFromMujoco()
          if (visible && !document.hidden) {
            raf = requestAnimationFrame(loop)
          } else {
            raf = 0
          }
        }

        const updateRunState = () => {
          if (visible && !document.hidden && !raf) {
            lastTs = performance.now()
            raf = requestAnimationFrame(loop)
          } else if ((!visible || document.hidden) && raf) {
            cancelAnimationFrame(raf)
            raf = 0
          }
        }

        ro = new ResizeObserver(resize)
        ro.observe(host)

        io = new IntersectionObserver(([entry]) => {
          visible = entry.isIntersecting
          updateRunState()
        })
        io.observe(host)

        themeObserver = new MutationObserver(() => {
          readThemeColors()
          syncSceneFromMujoco()
        })
        themeObserver.observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] })

        document.addEventListener('visibilitychange', updateRunState)
        setStatus('ready')
        updateRunState()

        return () => {
          document.removeEventListener('visibilitychange', updateRunState)
          dom.removeEventListener('pointerdown', onPointerDown)
          dom.removeEventListener('pointermove', onPointerMove)
          dom.removeEventListener('pointerup', onPointerUp)
          dom.removeEventListener('pointercancel', onPointerUp)
          dom.removeEventListener('wheel', onWheel)
        }
      } catch (err) {
        console.error('MuJoCo WASM initialization failed:', err)
        if (!cancelled) setStatus('error')
      }
    }

    let detachListeners: (() => void) | undefined
    void boot().then((fn) => {
      detachListeners = fn
    })

    return () => {
      cancelled = true
      cancelAnimationFrame(raf)
      detachListeners?.()
      ro?.disconnect()
      io?.disconnect()
      themeObserver?.disconnect()
      for (const d of disposables) d.dispose()
      renderer?.dispose()
      data?.delete()
      model?.delete()
    }
  }, [label])

  return (
    <div className="mujoco-stage">
      <div ref={hostRef} className="mujoco-host" />
      {status === 'ready' && <div ref={hudRef} className="mujoco-hud" translate="no" aria-hidden="true" />}
      {status !== 'ready' && (
        <div className="mujoco-overlay" role="status">
          {status === 'loading' ? loadingText : errorText}
        </div>
      )}
    </div>
  )
}
