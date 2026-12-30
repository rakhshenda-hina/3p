import { useId } from 'react'

const box =
  'w-full border bg-card px-4 py-3 text-base text-ink placeholder:text-muted/80 transition-colors duration-200 hover:border-muted focus:border-accent focus:outline-none disabled:opacity-50 disabled:hover:border-line'

/** Label, control, hint and error in one. `as` is input, textarea or select. */
export default function Field({ as: Control = 'input', label, hint, error, optional, className = '', children, ...props }) {
  const id = useId()
  const described = [error && `${id}-error`, hint && `${id}-hint`].filter(Boolean).join(' ')
  return (
    <div className={className}>
      <label htmlFor={id} className="mb-2 block text-sm text-ink">
        {label}
        {optional && <span className="text-muted"> (optional)</span>}
      </label>
      <Control
        id={id}
        aria-invalid={error ? true : undefined}
        aria-describedby={described || undefined}
        className={`${box} ${error ? 'border-error' : 'border-line'} ${Control === 'select' ? 'h-[3.125rem]' : ''}`}
        {...props}
      >
        {children}
      </Control>
      {hint && !error && <p id={`${id}-hint`} className="mt-2 text-sm text-muted">{hint}</p>}
      {error && <p id={`${id}-error`} className="mt-2 text-sm text-error">{error}</p>}
    </div>
  )
}
