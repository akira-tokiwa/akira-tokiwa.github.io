import { Component, type ReactNode } from 'react'

/**
 * If anything in the interactive layer throws, keep the prerendered content
 * readable instead of unmounting the whole page.
 */
export class ErrorBoundary extends Component<{ children: ReactNode }, { failed: boolean }> {
  state = { failed: false }

  static getDerivedStateFromError() {
    return { failed: true }
  }

  componentDidCatch(error: unknown) {
    console.error(error)
  }

  render() {
    if (this.state.failed) {
      return (
        <main className="wrap">
          <p>
            Akira Tokiwa —{' '}
            <a href="https://www.linkedin.com/in/akira-tokiwa" target="_blank" rel="noreferrer">
              LinkedIn
            </a>
          </p>
        </main>
      )
    }
    return this.props.children
  }
}
