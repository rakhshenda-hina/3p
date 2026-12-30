import { useRef } from 'react'
import { ArrowLeft, ArrowRight } from 'lucide-react'
import { useReducedMotion } from 'framer-motion'
import ProductCard from '../product/ProductCard'
import { IconButton, TextLink } from '../ui/Button'
import { ErrorMessage, ProductSkeletons } from '../ui/States'

export default function NewArrivals({ status, products, onRetry }) {
  const rail = useRef(null)
  const reduced = useReducedMotion()
  const move = (dir) => rail.current?.scrollBy({ left: dir * rail.current.clientWidth * 0.7, behavior: reduced ? 'auto' : 'smooth' })

  return (
    <section aria-labelledby="new" className="pt-24 lg:pt-36">
      <div className="wrap flex items-end justify-between gap-4">
        <div className="flex flex-wrap items-baseline gap-x-8 gap-y-2">
          <h2 id="new" className="text-title">New arrivals</h2>
          <TextLink to="/shop?sort=newest">See all</TextLink>
        </div>
        <div className="hidden sm:flex">
          <IconButton label="Scroll back" onClick={() => move(-1)}><ArrowLeft size={22} strokeWidth={1.5} /></IconButton>
          <IconButton label="Scroll forward" onClick={() => move(1)}><ArrowRight size={22} strokeWidth={1.5} /></IconButton>
        </div>
      </div>
      {status === 'error' ? (
        <div className="wrap"><ErrorMessage onRetry={onRetry} what="new arrivals" /></div>
      ) : (
        <ul
          ref={rail}
          aria-busy={status === 'loading'}
          className="no-scrollbar mt-8 flex snap-x gap-3 overflow-x-auto scroll-px-[clamp(1.25rem,4.5vw,4.5rem)] px-[clamp(1.25rem,4.5vw,4.5rem)] pb-2 sm:gap-6 lg:mt-12 [&>*]:w-[68vw] [&>*]:shrink-0 [&>*]:snap-start sm:[&>*]:w-[40vw] lg:[&>*]:w-[25vw] 2xl:[&>*]:w-[23rem]"
        >
          {status === 'loading' ? <ProductSkeletons count={5} /> : products.map((p, i) => (
            <li key={p.id}><ProductCard swapOnScroll product={p} index={Math.min(i, 3)} sizes="(min-width: 1024px) 25vw, (min-width: 640px) 40vw, 68vw" /></li>
          ))}
        </ul>
      )}
    </section>
  )
}
