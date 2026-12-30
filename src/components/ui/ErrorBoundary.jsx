import { Component } from 'react'

/** Last resort: catches a crash so visitors never see a blank page. */
export default class ErrorBoundary extends Component {
  state = { failed: false }

  static getDerivedStateFromError() {
    return { failed: true }
  }

  render() {
    if (!this.state.failed) return this.props.children
    return (
      <main className="wrap grid min-h-svh content-center justify-items-start gap-6">
        <h1 className="text-title">This page stopped working</h1>
        <p className="max-w-md text-muted">Reload to carry on. Your cart and wishlist are saved.</p>
        <button type="button" className="min-h-12 bg-gold px-8 font-medium text-onyx" onClick={() => window.location.reload()}>
          Reload the page
        </button>
      </main>
    )
  }
}
