import { ErrorMessage, ProductSkeletons } from '../ui/States'
import ProductCard from './ProductCard'

export const gridClass = 'grid grid-cols-2 gap-x-3 gap-y-10 sm:gap-x-6 sm:gap-y-14 md:grid-cols-3'

/** A grid that knows how to load, fail and fill. `status` comes from useAsync. */
export default function ProductGrid({ status, products, onRetry, skeletons = 6, className = gridClass, as }) {
  if (status === 'error') return <ErrorMessage onRetry={onRetry} />
  return (
    <div aria-busy={status === 'loading'} className={className}>
      {status === 'loading' ? <ProductSkeletons count={skeletons} /> : products.map((p, i) => <ProductCard key={p.id} index={i % 3} product={p} as={as} />)}
    </div>
  )
}
