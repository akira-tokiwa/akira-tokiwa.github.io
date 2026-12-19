// Static prerender for GitHub Pages: writes dist/index.html (ja) and dist/en/index.html (en)
// with fully rendered markup, per-language <head> metadata, JSON-LD, and a CSP <meta>.
// Fixes from the community `seo`, `performance` and `best-practices` skill audits.
import { createHash } from 'node:crypto'
import { mkdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs'
import { pathToFileURL } from 'node:url'

const SITE = 'https://atokiwa-tech.github.io/'
const MODIFIED = new Date().toISOString().slice(0, 10)
const { render } = await import(pathToFileURL('dist-ssr/entry-server.js').href)
const template = readFileSync('dist/index.html', 'utf8')

const meta = {
  ja: {
    path: '',
    locale: 'ja_JP',
    altLocale: 'en_US',
    title: '常盤 晟（Akira Tokiwa）| ロボティクスエンジニア・理学博士',
    description:
      '常盤 晟（Akira Tokiwa）。GMO AIR でヒューマノイドロボットの全身制御・強化学習・VLA を研究開発するエンジニア。東京大学 / Kavli IPMU で理学博士（物理学）。論文、公開コード、技術記事、連絡先。',
    ogTitle: '常盤 晟 — ロボティクスエンジニア、理学博士（物理学）',
    ogAlt: '星空の中を歩くポイントライト表示の人物と、常盤 晟の名前',
  },
  en: {
    path: 'en/',
    locale: 'en_US',
    altLocale: 'ja_JP',
    title: 'Akira Tokiwa (常盤 晟) | Robotics engineer, Ph.D. in physics',
    description:
      'Akira Tokiwa is a robotics engineer at GMO AIR working on humanoid whole-body control, reinforcement learning and VLA models, with a Ph.D. in physics from The University of Tokyo / Kavli IPMU. Publications, code, writing and contact.',
    ogTitle: 'Akira Tokiwa — Robotics engineer, Ph.D. in physics',
    ogAlt: 'A point-light walker in a star field next to the name Akira Tokiwa',
  },
}

const esc = (s) => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;')

function jsonLd(lang) {
  const m = meta[lang]
  return {
    '@context': 'https://schema.org',
    '@type': 'ProfilePage',
    url: SITE + m.path,
    inLanguage: lang,
    dateModified: MODIFIED,
    mainEntity: {
      '@type': 'Person',
      name: 'Akira Tokiwa',
      alternateName: '常盤 晟',
      url: SITE,
      description: m.description,
      jobTitle: 'Robotics Engineer',
      worksFor: {
        '@type': 'Organization',
        name: 'GMO Internet Group, Inc.',
        department: { '@type': 'Organization', name: 'GMO AIR' },
      },
      alumniOf: [
        { '@type': 'CollegeOrUniversity', name: 'The University of Tokyo' },
        { '@type': 'ResearchOrganization', name: 'Kavli Institute for the Physics and Mathematics of the Universe' },
      ],
      hasCredential: {
        '@type': 'EducationalOccupationalCredential',
        name: 'Ph.D. in Physics',
        credentialCategory: 'degree',
        recognizedBy: { '@type': 'CollegeOrUniversity', name: 'The University of Tokyo' },
      },
      knowsAbout: [
        'Humanoid robots',
        'Whole-body control',
        'Reinforcement learning',
        'Vision-Language-Action models',
        'Loco-manipulation',
        'Weak gravitational lensing',
        'Cosmological simulation',
      ],
      identifier: { '@type': 'PropertyValue', propertyID: 'ORCID', value: '0000-0002-1116-249X' },
      sameAs: [
        'https://github.com/atokiwa-tech',
        'https://www.linkedin.com/in/akira-tokiwa',
        'https://x.com/atokiwa_tech',
        'https://zenn.dev/atokiwa',
        'https://orcid.org/0000-0002-1116-249X',
      ],
    },
  }
}

function head(lang) {
  const m = meta[lang]
  const url = SITE + m.path
  return [
    `<title>${esc(m.title)}</title>`,
    `<meta name="description" content="${esc(m.description)}" />`,
    `<link rel="canonical" href="${url}" />`,
    `<link rel="alternate" hreflang="ja" href="${SITE}" />`,
    `<link rel="alternate" hreflang="en" href="${SITE}en/" />`,
    `<link rel="alternate" hreflang="x-default" href="${SITE}" />`,
    `<meta property="og:type" content="profile" />`,
    `<meta property="og:site_name" content="Akira Tokiwa" />`,
    `<meta property="og:url" content="${url}" />`,
    `<meta property="og:title" content="${esc(m.ogTitle)}" />`,
    `<meta property="og:description" content="${esc(m.description)}" />`,
    `<meta property="og:image" content="${SITE}og.png" />`,
    `<meta property="og:image:width" content="1200" />`,
    `<meta property="og:image:height" content="630" />`,
    `<meta property="og:image:alt" content="${esc(m.ogAlt)}" />`,
    `<meta property="og:locale" content="${m.locale}" />`,
    `<meta property="og:locale:alternate" content="${m.altLocale}" />`,
    `<meta property="profile:first_name" content="Akira" />`,
    `<meta property="profile:last_name" content="Tokiwa" />`,
    `<meta name="twitter:card" content="summary_large_image" />`,
    `<meta name="twitter:creator" content="@atokiwa_tech" />`,
    `<script type="application/ld+json">${JSON.stringify(jsonLd(lang)).replace(/</g, '\\u003c')}</script>`,
  ].join('\n    ')
}

// CSP: GitHub Pages can't send headers, so ship it as a <meta>. The only inline script is the
// pre-paint theme script; allow it by hash.
const inlineScripts = [...template.matchAll(/<script>([\s\S]*?)<\/script>/g)].map((m) => m[1])
const hashes = inlineScripts.map((s) => `'sha256-${createHash('sha256').update(s).digest('base64')}'`)
const csp = [
  "default-src 'self'",
  `script-src 'self' 'wasm-unsafe-eval' ${hashes.join(' ')}`,
  "style-src 'self'",
  "img-src 'self' data:",
  "font-src 'self'",
  "connect-src 'self' data:",
  "base-uri 'self'",
  "form-action 'none'",
  "object-src 'none'",
].join('; ')

for (const lang of ['ja', 'en']) {
  const html = template
    .replace('<html lang="ja">', `<html lang="${lang}">`)
    .replace('<!--head-->', `<meta http-equiv="Content-Security-Policy" content="${csp}" />\n    ${head(lang)}`)
    .replace('<!--app-->', render(lang))
  const dir = `dist/${meta[lang].path}`
  mkdirSync(dir, { recursive: true })
  writeFileSync(`${dir}index.html`, html)
  console.log(`prerendered ${dir}index.html (${(html.length / 1024).toFixed(1)} KB)`)
}

// Sitemap with reciprocal hreflang for both canonical URLs.
const alternates = `
    <xhtml:link rel="alternate" hreflang="ja" href="${SITE}" />
    <xhtml:link rel="alternate" hreflang="en" href="${SITE}en/" />
    <xhtml:link rel="alternate" hreflang="x-default" href="${SITE}" />`
writeFileSync(
  'dist/sitemap.xml',
  `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
  <url>
    <loc>${SITE}</loc>${alternates}
    <lastmod>${MODIFIED}</lastmod>
  </url>
  <url>
    <loc>${SITE}en/</loc>${alternates}
    <lastmod>${MODIFIED}</lastmod>
  </url>
</urlset>
`,
)
rmSync('dist-ssr', { recursive: true, force: true })
console.log('wrote dist/sitemap.xml')
