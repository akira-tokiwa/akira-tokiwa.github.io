import { StrictMode } from 'react'
import { renderToString } from 'react-dom/server'
import { App } from './App'
import { ErrorBoundary } from './components/ErrorBoundary'
import type { Lang } from './data/siteData'

export function render(lang: Lang) {
  return renderToString(
    <StrictMode>
      <ErrorBoundary>
        <App lang={lang} />
      </ErrorBoundary>
    </StrictMode>,
  )
}
