# 常盤 晟 / Akira Tokiwa — portal

Personal site for Akira Tokiwa: robotics engineer at GMO AIR, Ph.D. in physics (UTokyo / Kavli IPMU).
Vite + React 19 + TypeScript, prerendered to static HTML for GitHub Pages.

- `/` — Japanese, `/en/` — English (both fully prerendered, with their own `<head>` metadata)
- Hero: Two-stage figure — **Point-light walker** in a star field (`src/components/PointLightWalker.tsx`, 0 KB extra on initial load) + on-demand **Live MuJoCo WASM 3D Unitree G1** physics simulator (`src/components/MujocoG1Viewer.tsx` + `src/data/g1Simulation.ts`, 500 Hz contact physics & 50 Hz Capture-Point / Raibert gait controller)
- Critical CSS (`~4 KB` gzipped) split from async `@fontsource` CJK font map; strict CSP with `'wasm-unsafe-eval'`
- The page prints as a CV; `public/cv-ja.pdf` and `public/cv-en.pdf` are regenerated automatically in GitHub Actions CI

## Editing content

All copy lives in `src/data/siteData.ts` (each string has `ja` and `en`).
After editing, rebuild the CVs and share image (see below) so they stay in sync.

## Commands

```bash
npm install
npm run dev          # dev server (client-rendered)
npm run build        # type-check + build + prerender dist/index.html and dist/en/index.html
npx vite preview --port 4173   # serve dist/

# with the preview server running:
npm run check        # Playwright checks (uses the locally installed Chrome)
npm run artifacts    # regenerate public/cv-ja.pdf, public/cv-en.pdf, public/og.png, then build again
```

## Deploy

Push to `main` on `github.com/akira-tokiwa/akira-tokiwa.github.io`, and set
**Settings → Pages → Source** to **GitHub Actions**. The workflow lints, audits dependencies,
builds, prerenders, and deploys.

The canonical URL is `https://akira-tokiwa.github.io/` (set in `src/data/siteData.ts`,
`scripts/prerender.mjs`, and `public/robots.txt`). Change all three if you use a custom domain.

## Built with community Agent Skills

| Skill | Source | Used for |
|---|---|---|
| frontend-design | anthropics/skills | design direction and anti-template critique |
| web-design-guidelines, react-best-practices | vercel-labs/agent-skills | UI rules and React review |
| accessibility, seo, performance, core-web-vitals, best-practices | addyosmani/web-quality-skills | audits and fixes |
| webapp-testing | anthropics/skills | `scripts/check.mjs` |
| pdf | anthropics/skills | CV generation and verification |
