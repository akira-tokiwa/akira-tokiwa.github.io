// Visual + behavioural checks (pattern from anthropics/skills `webapp-testing`,
// ported to playwright-core so it drives the locally installed Chrome).
//
// Usage: node scripts/check.mjs [baseUrl] [outDir]
import { mkdirSync } from 'node:fs'
import { join } from 'node:path'
import { chromium } from 'playwright-core'

const base = process.argv[2] ?? 'http://localhost:4173/'
const out = process.argv[3] ?? 'screenshots'
mkdirSync(out, { recursive: true })

const browser = await chromium.launch({ channel: 'chrome' })
const failures = []
const check = (ok, msg) => {
  console.log(`${ok ? 'PASS' : 'FAIL'}  ${msg}`)
  if (!ok) failures.push(msg)
}

async function open(opts, url = base) {
  const context = await browser.newContext(opts)
  const page = await context.newPage()
  const errors = []
  page.on('console', (m) => m.type() === 'error' && errors.push(m.text().slice(0, 200)))
  page.on('pageerror', (e) => errors.push(e.message))
  await page.goto(url, { waitUntil: 'networkidle' })
  await page.waitForTimeout(2300) // let the walker assemble
  return { context, page, errors }
}

// Desktop, light, Japanese
{
  const { context, page, errors } = await open({
    viewport: { width: 1440, height: 900 },
    locale: 'ja-JP',
    colorScheme: 'light',
  })
  check(errors.length === 0, `desktop: no console errors ${errors.join(' | ')}`)
  check((await page.locator('h1').count()) === 1, 'exactly one h1')
  check((await page.getAttribute('html', 'lang')) === 'ja', 'html lang=ja on /')
  const prerendered = await (await fetch(base)).text()
  check(prerendered.includes('hero-name') && prerendered.includes('MNRAS'), 'HTML is prerendered (content present without JS)')
  check(prerendered.includes('Content-Security-Policy'), 'CSP meta present')
  await page.screenshot({ path: join(out, 'desktop-hero.png') })
  await page.screenshot({ path: join(out, 'desktop-full.png'), fullPage: true })

  // Skeleton toggle
  await page.getByRole('button', { name: '骨格を表示' }).click()
  await page.waitForTimeout(300)
  await page.locator('.plate').screenshot({ path: join(out, 'plate-bones.png') })

  // Live MuJoCo WASM 3D mode + Push torso disturbance recovery
  await page.getByRole('button', { name: /MuJoCo/ }).click()
  check(page.url().includes('sim=mujoco'), 'MuJoCo mode reflected in URL (?sim=mujoco)')
  await page.locator('.mujoco-hud').waitFor({ state: 'visible', timeout: 15000 })
  await page.waitForTimeout(600)
  await page.getByRole('button', { name: '外力を加える' }).click()
  await page.waitForTimeout(40) // capture while the 136 ms force vector arrow is active
  await page.locator('.plate').screenshot({ path: join(out, 'plate-mujoco.png') })
  await page.waitForTimeout(700)
  const hudText = (await page.locator('.mujoco-hud').textContent()) ?? ''
  const comMatch = hudText.match(/CoM\s+([\d.]+)\s+m/)
  const comZ = comMatch ? Number.parseFloat(comMatch[1]) : 0
  check(comZ > 0.5, `MuJoCo G1 recovers balance after push (${hudText})`)
  check(errors.length === 0, `MuJoCo WASM ran under strict CSP without errors ${errors.join(' | ')}`)

  // Filter syncs to URL
  await page.getByRole('button', { name: /ロボティクス/ }).click()
  check(page.url().includes('field=robotics'), 'filter state reflected in URL')
  check((await page.locator('.biblio-item').count()) === 2, 'robotics filter shows 2 items')

  // Language switch navigates to the prerendered English page
  await page.getByRole('link', { name: /^EN/ }).click()
  await page.waitForLoadState('networkidle')
  check(new URL(page.url()).pathname === '/en/', 'language switch goes to /en/')
  check((await page.getAttribute('html', 'lang')) === 'en', 'html lang is en on /en/')
  await page.screenshot({ path: join(out, 'desktop-en.png') })
  await context.close()
}

// Deep link restores state
{
  const { context, page } = await open({ viewport: { width: 1280, height: 800 } }, `${base}en/?field=astrophysics`)
  check((await page.locator('.biblio-item').count()) === 4, 'deep link ?field=astrophysics restores filter')
  check((await page.locator('h1').innerText()).includes('Akira'), '/en/ renders English')
  await context.close()
}

// Dark mode
{
  const { context, page } = await open({ viewport: { width: 1440, height: 900 }, colorScheme: 'dark', locale: 'ja-JP' })
  check((await page.getAttribute('html', 'data-theme')) === 'dark', 'dark theme follows system preference')
  await page.screenshot({ path: join(out, 'desktop-dark.png') })
  await page.getByRole('button', { name: /MuJoCo/ }).click()
  await page.locator('.mujoco-hud').waitFor({ state: 'visible', timeout: 15000 })
  await page.waitForTimeout(500)
  await page.locator('.plate').screenshot({ path: join(out, 'plate-mujoco-dark.png') })
  await context.close()
}

// Mobile (true 390px emulation)
{
  const { context, page, errors } = await open({
    viewport: { width: 390, height: 844 },
    deviceScaleFactor: 2,
    isMobile: true,
    hasTouch: true,
    locale: 'ja-JP',
  })
  const overflow = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth)
  check(overflow <= 0, `mobile: no horizontal overflow (${overflow}px)`)
  check(errors.length === 0, 'mobile: no console errors')
  await page.screenshot({ path: join(out, 'mobile-hero.png') })
  await page.screenshot({ path: join(out, 'mobile-full.png'), fullPage: true })
  await page.getByRole('button', { name: 'メニュー' }).click()
  check(await page.locator('#mobile-nav').isVisible(), 'mobile menu opens')
  await context.close()
}

// Reduced motion renders a static figure without errors
{
  const { context, errors } = await open({ viewport: { width: 1280, height: 800 }, reducedMotion: 'reduce' })
  check(errors.length === 0, 'reduced motion: no errors')
  await context.close()
}

await browser.close()
console.log(failures.length ? `\n${failures.length} check(s) failed` : '\nAll checks passed')
process.exit(failures.length ? 1 : 0)
