import { Link } from 'react-router-dom'
import { site } from '../../config/site'
import Logo from '../ui/Logo'
import { SewnLine } from '../ui/Reveal'
import SocialLinks from './SocialLinks'

const groups = [
  { title: 'Shop', links: [['Men', '/shop?category=men'], ['Women', '/shop?category=women'], ['Kids', '/shop?category=kids'], ['Accessories', '/shop?category=accessories'], ['Everything', '/shop']] },
  { title: '3P', links: [['About', '/about'], ['Contact', '/contact'], ['Wishlist', '/wishlist'], ['Cart', '/cart']] },
]

export default function Footer() {
  const { email, phone, address } = site.contact
  return (
    <footer className="on-dark mt-24 bg-paper lg:mt-36">
      <SewnLine />
      <div className="wrap grid gap-x-8 gap-y-12 py-14 sm:grid-cols-2 lg:grid-cols-[1.6fr_1fr_1fr_1.5fr] lg:py-20">
        <Logo lazy className="size-36 lg:size-44" />
        {groups.map(({ title, links }) => (
          <nav key={title} aria-label={title}>
            <h2 className="text-2xl">{title}</h2>
            <ul className="mt-3">
              {links.map(([label, to]) => (
                <li key={to}>
                  <Link to={to} className="inline-block py-1.5 text-muted transition-colors hover:text-accent-hover">{label}</Link>
                </li>
              ))}
            </ul>
          </nav>
        ))}
        <div>
          <h2 className="text-2xl">Get in touch</h2>
          <address className="mt-3 text-muted not-italic">
            <p className="py-1.5">{email}</p>
            <p className="py-1.5">{phone}</p>
            <p className="py-1.5">{address}</p>
          </address>
          <SocialLinks className="mt-3 -ml-2.5" />
        </div>
      </div>
      <p className="wrap pb-8 text-sm text-muted">© {new Date().getFullYear()} {site.name}, {site.domain}. Prices are in Pakistani rupees.</p>
    </footer>
  )
}
