// Generates the downloadable CVs (public/cv-ja.pdf, public/cv-en.pdf) from the page's
// print stylesheet, and the social preview image (public/og.png).
// Verification of the PDFs follows the anthropics/skills `pdf` skill (pypdf text extraction).
//
// Usage: npm run build && npx vite preview --port 4173 & node scripts/artifacts.mjs
import { chromium } from 'playwright-core'

const base = process.argv[2] ?? 'http://localhost:4173/'
const browser = await chromium.launch({ channel: 'chrome' })

for (const lang of ['ja', 'en']) {
  const context = await browser.newContext({ colorScheme: 'light', reducedMotion: 'reduce' })
  const page = await context.newPage()
  await page.goto(`${base}${lang === 'en' ? 'en/' : ''}`, { waitUntil: 'networkidle' })
  await page.evaluate(() => document.fonts.ready)
  await page.emulateMedia({ media: 'print' })
  await page.pdf({
    path: `public/cv-${lang}.pdf`,
    format: 'A4',
    scale: 0.84,
    printBackground: true,
    displayHeaderFooter: true,
    headerTemplate: '<span></span>',
    footerTemplate:
      '<div style="width:100%;font-size:8px;color:#666;padding:0 16mm;display:flex;justify-content:space-between;font-family:sans-serif">' +
      '<span>Akira Tokiwa — atokiwa-tech.github.io</span><span><span class="pageNumber"></span> / <span class="totalPages"></span></span></div>',
    margin: { top: '14mm', bottom: '16mm', left: '0', right: '0' },
  })
  console.log(`wrote public/cv-${lang}.pdf`)
  await context.close()
}

// OG image: 1200x630, hero only, walker assembled with skeleton visible
{
  const context = await browser.newContext({
    viewport: { width: 1200, height: 630 },
    bypassCSP: true, // only to inject the crop styles below
    deviceScaleFactor: 1,
    colorScheme: 'light',
    locale: 'ja-JP',
  })
  const page = await context.newPage()
  await page.goto(base, { waitUntil: 'networkidle' })
  await page.getByRole('button', { name: '骨格を表示' }).click()
  await page.addStyleTag({
    content: `
      .site-header, .actions, .plate-controls, .plate-caption, .facts { display: none !important; }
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
