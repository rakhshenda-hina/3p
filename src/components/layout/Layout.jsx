import { useEffect, useRef } from 'react'
import { motion } from 'framer-motion'
import { Outlet, useLocation } from 'react-router-dom'
import CartDrawer from '../cart/CartDrawer'
import Footer from './Footer'
import MobileMenu from './MobileMenu'
import Navbar from './Navbar'
import SearchOverlay from './SearchOverlay'

export default function Layout() {
  const { pathname } = useLocation()
  const main = useRef(null)
  const first = useRef(true)

  // On a new page, go to the top and move focus there for screen readers.
  useEffect(() => {
    if (first.current) {
      first.current = false
      return
    }
    window.scrollTo(0, 0)
    main.current?.focus({ preventScroll: true })
  }, [pathname])

  return (
    <div className="flex min-h-svh flex-col">
      <a
        href="#main"
        onClick={(e) => {
          e.preventDefault()
          main.current?.focus()
        }}
        className="fixed top-2 left-2 z-[60] -translate-y-20 bg-gold px-4 py-2 text-onyx focus:translate-y-0"
      >
        Skip to content
      </a>
      <Navbar />
      <main id="main" ref={main} tabIndex={-1} className="flex-1">
        <motion.div key={pathname} initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.45 }}>
          <Outlet />
        </motion.div>
      </main>
      <Footer />
      <MobileMenu />
      <SearchOverlay />
      <CartDrawer />
    </div>
  )
}
