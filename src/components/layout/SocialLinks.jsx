import { FaFacebookF, FaInstagram, FaTiktok, FaWhatsapp } from 'react-icons/fa6'
import { site } from '../../config/site'

const icons = { instagram: FaInstagram, facebook: FaFacebookF, tiktok: FaTiktok, whatsapp: FaWhatsapp }

export default function SocialLinks({ className = '' }) {
  return (
    <ul className={`flex ${className}`}>
      {site.socials.map(({ id, label, href }) => {
        const Icon = icons[id]
        const isPlaceholder = href === '#'
        return (
          <li key={id}>
            <a
              href={href}
              aria-label={isPlaceholder ? `${label} (link to be added)` : label}
              onClick={isPlaceholder ? (e) => e.preventDefault() : undefined}
              {...(isPlaceholder ? {} : { target: '_blank', rel: 'noreferrer' })}
              className="grid size-11 place-items-center text-accent transition-colors hover:text-accent-hover"
            >
              <Icon size={19} aria-hidden="true" />
            </a>
          </li>
        )
      })}
    </ul>
  )
}
