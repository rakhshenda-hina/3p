import logo from '../../assets/logo/3p-logo.jpg'

/** The brand's own file, always whole, square and unaltered. Set its size with className. */
export default function Logo({ className = '', alt = '3P', lazy = false }) {
  return <img src={logo} alt={alt} width="1254" height="1254" loading={lazy ? 'lazy' : 'eager'} className={`block ${className}`} />
}
