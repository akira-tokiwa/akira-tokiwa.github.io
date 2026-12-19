import react from '@vitejs/plugin-react'
import { defineConfig, type Plugin } from 'vite'

/**
 * Slim the @fontsource stylesheet:
 * - drop legacy .woff fallbacks (every modern browser supports woff2), halving font CSS
 * - use font-display: optional so a late-arriving web font never reflows the hero (CLS)
 */
function slimFontsource(): Plugin {
  return {
    name: 'slim-fontsource',
    enforce: 'pre',
    transform(code, id) {
      if (!id.includes('@fontsource') || !id.endsWith('.css')) return null
      return code
        .replace(/,\s*url\([^)]+\.woff\)\s*format\(['"]woff['"]\)/g, '')
        .replace(/font-display:\s*swap/g, 'font-display: optional')
    },
  }
}

// Served from the root of https://akira-tokiwa.github.io/
// (override via VITE_BASE_PATH='/<repo>/' for subpath staging).
export default defineConfig({
  base: process.env.VITE_BASE_PATH || '/',
  plugins: [slimFontsource(), react()],
  build: {
    // Never base64-inline font subsets into CSS so the browser only fetches needed slices.
    assetsInlineLimit: (file) => (/\.woff2?$/.test(file) ? false : undefined),
  },
})
