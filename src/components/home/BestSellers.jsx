import ProductCard from '../product/ProductCard'
import { TextLink } from '../ui/Button'
import { ErrorMessage, ProductSkeletons } from '../ui/States'

/** One large piece beside four smaller ones. */
export default function BestSellers({ status, products, onRetry }) {
  const [lead, ...rest] = products
  return (
    <section aria-labelledby="best" className="wrap pt-24 lg:pt-36">
      <div className="flex flex-wrap items-baseline gap-x-8 gap-y-2">
        <h2 id="best" className="text-title">Best sellers</h2>
        <TextLink to="/shop?sort=best">See all</TextLink>
      </div>
      {status === 'error' ? (
        <ErrorMessage onRetry={onRetry} what="best sellers" />
      ) : (
        <div aria-busy={status === 'loading'} className="mt-8 grid gap-x-6 gap-y-10 lg:mt-12 lg:grid-cols-2">
          {status === 'loading' ? <ProductSkeletons count={1} /> : lead && <ProductCard swapOnScroll product={lead} large sizes="(min-width: 1024px) 50vw, 100vw" />}
          <div className="grid grid-cols-2 gap-x-3 gap-y-10 sm:gap-x-6">
            {status === 'loading' ? <ProductSkeletons /> : rest.slice(0, 4).map((p, i) => <ProductCard swapOnScroll key={p.id} index={i % 2} product={p} />)}
          </div>
        </div>
      )}
    </section>
  )
}
