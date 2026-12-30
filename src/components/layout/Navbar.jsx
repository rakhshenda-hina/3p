import { motion, useScroll } from 'framer-motion'
import { Heart, Menu, Search, ShoppingBag } from 'lucide-react'
import { Link, useLocation } from 'react-router-dom'
import { mainNav } from '../../config/site'
import { useCart } from '../../context/CartContext'
import { useUI } from '../../context/UIContext'
import { useWishlist } from '../../context/WishlistContext'
import { pluralize } from '../../utils/format'
import { IconButton } from '../ui/Button'
import Logo from '../ui/Logo'
import ThemeMenu from './ThemeMenu'

/** True when a nav link matches the current path and category. */
export function useIsActive() {
  const { pathname, search } = useLocation()
  const category = new URLSearchParams(search).get('category')
  return (to) => {
    const [path, query] = to.split('?')
    return path === pathname && (query ? query === `category=${category}` : true)
  }
}

function Count({ value }) {
  if (!value) return null
  return (
    <motion.span key={value} initial={{ scale: 1.6 }} animate={{ scale: 1 }} transition={{ type: 'spring', stiffness: 420, damping: 16 }} aria-hidden="true" className="absolute top-0.5 right-0 grid h-[1.15rem] min-w-[1.15rem] place-items-center rounded-full bg-gold px-1 text-[0.7rem] font-semibold text-onyx tabular-nums">
      {value > 99 ? '99+' : value}
    </motion.span>
  )
}

export default function Navbar() {
  const cart = useCart()
  const wishlist = useWishlist()
  const { open, panel } = useUI()
  const isActive = useIsActive()
  const { scrollYProgress } = useScroll()

  return (
    <header className="on-dark sticky top-0 z-40 border-b border-line bg-paper">
      <div className="mx-auto flex h-16 max-w-[90rem] items-center pr-2 sm:pr-[clamp(0.5rem,3.7vw,3.7rem)] sm:pl-[clamp(0rem,4.5vw,4.5rem)] lg:h-20">
        <Link to="/" className="shrink-0">
          <Logo className="size-16 lg:size-20" alt="3P home" />
        </Link>

        <nav aria-label="Main" className="ml-10 hidden lg:block">
          <ul className="flex gap-9 text-[0.95rem]">
            {mainNav.map(({ label, to }) => (
              <li key={to}>
                <Link to={to} aria-current={isActive(to) ? 'page' : undefined} className="stitch-link py-2">{label}</Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="ml-auto flex items-center lg:gap-1">
          <IconButton label="Search" aria-haspopup="dialog" onClick={() => open('search')}>
            <Search size={21} strokeWidth={1.5} />
          </IconButton>
          <ThemeMenu />
          <Link
            to="/wishlist"
            aria-label={`Wishlist, ${pluralize(wishlist.count, 'item')}`}
            className="relative grid size-11 place-items-center transition-colors hover:text-accent-hover"
          >
            <Heart size={21} strokeWidth={1.5} />
            <Count value={wishlist.count} />
          </Link>
          <IconButton label={`Cart, ${pluralize(cart.count, 'item')}`} aria-haspopup="dialog" onClick={() => open('cart')}>
            <ShoppingBag size={21} strokeWidth={1.5} />
            <Count value={cart.count} />
          </IconButton>
          <IconButton label="Menu" aria-haspopup="dialog" aria-expanded={panel === 'menu'} onClick={() => open('menu')} className="lg:hidden">
            <Menu size={23} strokeWidth={1.5} />
          </IconButton>
        </div>
      </div>
      {/* A gold line that grows along the header as the page scrolls */}
      <motion.div aria-hidden="true" className="absolute inset-x-0 -bottom-px h-0.5 origin-left bg-gold" style={{ scaleX: scrollYProgress }} />
    </header>
  )
}
