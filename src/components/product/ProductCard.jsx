import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Plus, X } from 'lucide-react'
import { Link } from 'react-router-dom'
import { useSwapOnScroll } from '../../hooks/useSwapOnScroll'
import { useCart } from '../../context/CartContext'
import { formatPrice } from '../../utils/format'
import { getProductImages } from '../../utils/images'
import Image from '../ui/Image'
import Reveal from '../ui/Reveal'
import WishlistButton from './WishlistButton'

const SIZES = '(min-width: 1024px) 24vw, (min-width: 640px) 33vw, 50vw'

export default function ProductCard({ product, sizes = SIZES, large = false, index = 0, swapOnScroll = false, as: Heading = 'h3' }) {
  const { name, slug, price, colors } = product
  const [color, setColor] = useState(colors[0])
  const [front, back] = getProductImages(product, color.id)
  const [area, swapped] = useSwapOnScroll(swapOnScroll)
  const to = `/product/${slug}?color=${color.id}`

  return (
    <Reveal as="article" index={index} className="group relative flex h-full flex-col">
      <div ref={area} className={`relative overflow-hidden bg-card ${large ? 'aspect-[4/5] lg:aspect-auto lg:flex-1' : 'aspect-[4/5]'}`}>
        <Link to={to} tabIndex={-1} aria-hidden="true" className="absolute inset-0 transition-transform duration-700 ease-cloth group-hover:scale-105">
          <Image key={front?.src} {...front} sizes={sizes} tag />
          {back && (
            <span
              className={`absolute inset-0 transition-opacity duration-700 ${swapOnScroll ? '' : 'hidden [@media(hover:hover)]:block'} ${swapped ? 'opacity-100 [@media(hover:hover)]:group-hover:opacity-0' : 'opacity-0 [@media(hover:hover)]:group-hover:opacity-100'}`}
            >
              <Image key={back.src} {...back} sizes={sizes} />
            </span>
          )}
        </Link>
        <WishlistButton product={product} className="absolute! top-1 right-1 z-10 bg-paper/85" />
        <QuickAdd product={product} color={color} />
      </div>

      <div className="pt-4">
        <Heading className={large ? 'text-3xl' : 'text-xl sm:text-2xl'}>
          <Link to={to} className="leading-tight transition-colors group-hover:text-accent-hover">{name}</Link>
        </Heading>
        <div className="mt-1 flex flex-wrap items-center justify-between gap-x-3">
          <p className="text-sm text-muted tabular-nums sm:text-base">{formatPrice(price)}</p>
          <div role="group" aria-label={`${name} colours`} className="-mr-1.5 flex">
            {colors.map((c) => (
              <button key={c.id} type="button" aria-label={c.name} aria-pressed={c.id === color.id} onClick={() => setColor(c)} className="group/dot grid size-6 place-items-center sm:size-7">
                <span className="size-3.5 rounded-full border border-muted/70 outline-offset-2 group-aria-pressed/dot:outline group-aria-pressed/dot:outline-accent" style={{ background: c.hex }} />
              </button>
            ))}
          </div>
        </div>
      </div>
    </Reveal>
  )
}

/** One-size products are added straight away; the rest ask for a size first. */
function QuickAdd({ product, color }) {
  const [open, setOpen] = useState(false)
  const { addItem } = useCart()
  const { sizes, soldOut, name } = product

  const add = (size) => {
    addItem(product, { color, size })
    setOpen(false)
  }

  return (
    <div onKeyDown={(e) => e.key === 'Escape' && setOpen(false)}>
      <button
        type="button"
        aria-label={`Quick add ${name}`}
        aria-expanded={sizes.length > 1 ? open : undefined}
        onClick={() => (sizes.length === 1 ? add(sizes[0]) : setOpen(!open))}
        className="absolute right-0 bottom-0 z-10 flex h-11 min-w-11 items-center justify-center gap-2 bg-gold text-sm font-medium text-onyx transition-[opacity,background-color] duration-200 hover:bg-gold-light lg:px-4 [@media(hover:hover)]:opacity-0 [@media(hover:hover)]:group-hover:opacity-100 [@media(hover:hover)]:group-focus-within:opacity-100"
      >
        <Plus size={18} strokeWidth={1.75} aria-hidden="true" />
        <span className="hidden lg:inline">Quick add</span>
      </button>
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ y: '100%' }}
            animate={{ y: 0 }}
            exit={{ y: '100%' }}
            transition={{ duration: 0.28, ease: [0.22, 0.8, 0.24, 1] }}
            className="absolute inset-x-0 bottom-0 z-20 bg-card p-3 pt-1 sm:p-4 sm:pt-2"
          >
            <div className="flex items-center justify-between">
              <p className="text-sm">Choose a size</p>
              <button type="button" aria-label="Close sizes" onClick={() => setOpen(false)} className="-mr-2 grid size-10 place-items-center hover:text-accent-hover">
                <X size={17} strokeWidth={1.5} />
              </button>
            </div>
            <div className="flex flex-wrap gap-1.5">
              {sizes.map((size) => (
                <button
                  key={size}
                  type="button"
                  disabled={soldOut.includes(size)}
                  aria-label={`Add size ${size}${soldOut.includes(size) ? ', sold out' : ''}`}
                  onClick={() => add(size)}
                  className="min-h-10 min-w-10 border border-line px-2 text-sm transition-colors hover:not-disabled:border-accent hover:not-disabled:text-accent-hover disabled:text-muted disabled:line-through"
                >
                  {size}
                </button>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
