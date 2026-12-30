import Button from './Button'

export function PageLoader() {
  return (
    <div role="status" className="grid min-h-[70svh] place-items-center">
      <span className="sr-only">Loading</span>
      <span aria-hidden="true" className="stitch block w-40 animate-pulse" />
    </div>
  )
}

/** Used for empty lists and failed requests: says what happened and offers the next step. */
export function Message({ title, children, action, as: Heading = 'h2', role }) {
  return (
    <div role={role} className="flex flex-col items-start gap-5 py-16">
      <Heading className="text-title">{title}</Heading>
      <p className="max-w-md text-muted">{children}</p>
      {action}
    </div>
  )
}

export function ErrorMessage({ onRetry, what = 'products' }) {
  return (
    <Message role="alert" title={`The ${what} didn’t load`} action={<Button variant="outline" onClick={onRetry}>Try again</Button>}>
      Check your internet connection, then try again.
    </Message>
  )
}

export function ProductSkeletons({ count = 4 }) {
  return Array.from({ length: count }, (_, i) => (
    <div key={i} aria-hidden="true" className="animate-pulse">
      <div className="aspect-[4/5] bg-card" />
      <div className="mt-4 h-5 w-2/3 bg-card" />
      <div className="mt-2 h-4 w-1/3 bg-card" />
    </div>
  ))
}
