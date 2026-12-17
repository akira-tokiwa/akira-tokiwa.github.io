import '@fontsource/ibm-plex-sans-jp/400.css'
import '@fontsource/ibm-plex-sans-jp/700.css'
import { StrictMode } from 'react'
import { createRoot, hydrateRoot } from 'react-dom/client'
import { App } from './App'
import { ErrorBoundary } from './components/ErrorBoundary'
import './index.css'

const lang = window.location.pathname.startsWith('/en') ? 'en' : 'ja'
const root = document.getElementById('root')!
const tree = (
  <StrictMode>
    <ErrorBoundary>
      <App lang={lang} />
    </ErrorBoundary>
  </StrictMode>
)

// Production pages are prerendered (scripts/prerender.mjs); the dev server is not.
if (root.firstElementChild) hydrateRoot(root, tree)
else createRoot(root).render(tree)
