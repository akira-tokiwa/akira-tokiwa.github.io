import react from '@vitejs/plugin-react'
import { defineConfig, type Plugin } from 'vite'

/**
 * Slim the @fontsource stylesheet (performance / core-web-vitals skill findings):
 * - drop the legacy .woff fallbacks (every target browser supports woff2), halving the CSS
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

// Served from the root of https://atokiwa-tech.github.io/
// (for a project page such as /<repo>/, change base to '/<repo>/').
export default defineConfig({
  base: '/',
  plugins: [slimFontsource(), react()],
  build: {
    // Never base64-inline font subsets into the CSS: the browser only downloads the
    // unicode-range slices a page actually uses, so inlining would ship all of them.
    assetsInlineLimit: (file) => (/\.woff2?$/.test(file) ? false : undefined),
  },
})
