import { StrictMode } from 'react'
import { createRoot, hydrateRoot } from 'react-dom/client'
import { App } from './App'
import { ErrorBoundary } from './components/ErrorBoundary'
import './index.css'

const base = import.meta.env.BASE_URL
const enPrefix = `${base.endsWith('/') ? base : `${base}/`}en`
const lang = window.location.pathname === enPrefix || window.location.pathname.startsWith(`${enPrefix}/`) ? 'en' : 'ja'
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

// Load the ~190 KB unicode-range @font-face map asynchronously after first paint
// so critical-path CSS stays ~4 KB gzipped.
void import('./fonts')
