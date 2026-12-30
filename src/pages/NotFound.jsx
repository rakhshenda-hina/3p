import Button from '../components/ui/Button'
import { usePageTitle } from '../hooks/usePageTitle'

export default function NotFound() {
  usePageTitle('Page not found')
  return (
    <div className="wrap grid min-h-[70svh] content-center justify-items-start pt-16">
      <p className="font-serif text-[clamp(8rem,28vw,24rem)] leading-[0.8] font-medium tracking-[-0.04em] text-accent">404</p>
      <h1 className="mt-10 text-title">This page has come unstitched</h1>
      <p className="mt-4 max-w-md text-muted">The address may be mistyped, or the page may have moved.</p>
      <div className="mt-8 flex flex-wrap gap-3">
        <Button to="/shop">Shop everything</Button>
        <Button to="/" variant="outline">Go home</Button>
      </div>
    </div>
  )
}
