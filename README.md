# 常盤 晟 / Akira Tokiwa — portal

Personal site for Akira Tokiwa: robotics engineer at GMO AIR, Ph.D. in physics (UTokyo / Kavli IPMU).
Vite + React 19 + TypeScript, prerendered to static HTML for GitHub Pages.

- `/` — Japanese, `/en/` — English (both fully prerendered, with their own `<head>` metadata)
- Hero: **Point-light walker** in a star field (`src/components/PointLightWalker.tsx`)
- Critical CSS (`~4 KB` gzipped) split from async `@fontsource` CJK font map; strict CSP
- Primary contact: [LinkedIn](https://www.linkedin.com/in/akira-tokiwa)

## Editing content

All copy lives in `src/data/siteData.ts` (each string has `ja` and `en`).

## Commands

```bash
npm install
npm run dev          # dev server (client-rendered)
npm run build        # type-check + build + prerender dist/index.html and dist/en/index.html
npx vite preview --port 4173   # serve dist/

# with the preview server running:
npm run check        # Playwright checks (uses the locally installed Chrome)
npm run artifacts    # regenerate public/og.png, then build again
```

## Deploy

Push to `main` on `github.com/akira-tokiwa/akira-tokiwa.github.io`, and set
**Settings → Pages → Source** to **GitHub Actions**. The workflow lints, audits dependencies,
builds, prerenders, regenerates `og.png`, verifies with Playwright, and deploys.

The canonical URL is `https://akira-tokiwa.github.io/` (set in `src/data/siteData.ts`,
`scripts/prerender.mjs`, and `public/robots.txt`).
