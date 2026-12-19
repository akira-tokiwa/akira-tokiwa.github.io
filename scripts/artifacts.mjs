// Generates the social preview image (public/og.png) from the hero section.
//
// Usage: npm run build && npx vite preview --port 4173 & node scripts/artifacts.mjs
import { chromium } from 'playwright-core'

const base = process.argv[2] ?? 'http://localhost:4173/'
const browser = await chromium.launch({ channel: 'chrome' })

// OG image: 1200x630, hero only, walker assembled with skeleton visible
{
  const context = await browser.newContext({
    viewport: { width: 1200, height: 630 },
    deviceScaleFactor: 1,
    bypassCSP: true, // only to inject the crop styles below
    colorScheme: 'light',
    locale: 'ja-JP',
  })
  const page = await context.newPage()
  await page.goto(base, { waitUntil: 'networkidle' })
  await page.getByRole('button', { name: '骨格を表示' }).click()
  await page.addStyleTag({
    content: `
      .site-header, .actions, .plate-bar, .facts { display: none !important; }
      .hero { padding: 64px 0 0 !important; }
      .hero-grid { grid-template-columns: 1.1fr 0.9fr !important; align-items: start !important; }
      .plate-frame { aspect-ratio: auto !important; height: 502px; }
      .hero-positioning { font-size: 26px !important; }
    `,
  })
  await page.evaluate(() => window.scrollTo(0, 0))
  await page.waitForTimeout(2600)
  await page.screenshot({ path: 'public/og.png' })
  console.log('wrote public/og.png')
  await context.close()
}

await browser.close()
