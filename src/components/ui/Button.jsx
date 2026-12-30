import { Link } from 'react-router-dom'

const base =
  'inline-flex min-h-12 items-center justify-center gap-2 px-8 text-[0.95rem] font-medium transition-colors duration-200 disabled:opacity-45'
const variants = {
  primary: 'patch bg-gold text-onyx hover:not-disabled:bg-gold-light',
  outline: 'patch border border-accent/60 text-ink hover:not-disabled:border-accent hover:not-disabled:text-accent-hover',
}

/** Renders a link when given `to`, otherwise a button. */
export default function Button({ to, variant = 'primary', className = '', type = 'button', ...props }) {
  const classes = `${base} ${variants[variant]} ${className}`
  return to ? <Link to={to} className={classes} {...props} /> : <button type={type} className={classes} {...props} />
}

export function TextLink({ className = '', ...props }) {
  return <Link className={`stitch-link inline-block py-1 text-accent ${className}`} {...props} />
}

export function IconButton({ label, className = '', children, ...props }) {
  return (
    <button
      type="button"
      aria-label={label}
      className={`relative grid size-11 shrink-0 place-items-center transition-colors duration-200 hover:text-accent-hover ${className}`}
      {...props}
    >
      {children}
    </button>
  )
}
