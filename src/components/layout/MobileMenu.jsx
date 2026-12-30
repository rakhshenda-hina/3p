import { Link } from 'react-router-dom'
import { mainNav } from '../../config/site'
import { useUI } from '../../context/UIContext'
import Dialog from '../ui/Dialog'
import { useIsActive } from './Navbar'
import SocialLinks from './SocialLinks'

export default function MobileMenu() {
  const { panel, close } = useUI()
  const isActive = useIsActive()
  const links = [...mainNav.slice(0, 4), { label: 'Everything', to: '/shop' }]
  const more = [{ label: 'About', to: '/about' }, { label: 'Contact', to: '/contact' }, { label: 'Wishlist', to: '/wishlist' }]

  return (
    <Dialog open={panel === 'menu'} onClose={close} title="Menu">
      <nav aria-label="Mobile" className="flex min-h-full flex-col px-6 pt-4 pb-8">
        <ul>
          {links.map(({ label, to }) => (
            <li key={to}>
              <Link to={to} onClick={close} aria-current={isActive(to) ? 'page' : undefined} className="block py-2.5 font-serif text-[2.6rem] leading-tight hover:text-accent-hover aria-[current=page]:text-accent">
                {label}
              </Link>
            </li>
          ))}
        </ul>
        <div aria-hidden="true" className="stitch my-7" />
        <ul>
          {more.map(({ label, to }) => (
            <li key={to}>
              <Link to={to} onClick={close} className="block py-2.5 hover:text-accent-hover">{label}</Link>
            </li>
          ))}
        </ul>
        <SocialLinks className="mt-auto -ml-2.5 pt-8" />
      </nav>
    </Dialog>
  )
}
