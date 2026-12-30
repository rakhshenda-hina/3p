import { useState } from 'react'
import { Link, useParams, useSearchParams } from 'react-router-dom'
import { ColorPicker, SizePicker } from '../components/product/OptionGroup'
import ProductGallery from '../components/product/ProductGallery'
import ProductGrid from '../components/product/ProductGrid'
import SizeGuide from '../components/product/SizeGuide'
import WishlistButton from '../components/product/WishlistButton'
import Button from '../components/ui/Button'
import QuantityStepper from '../components/ui/QuantityStepper'
import { ErrorMessage, Message, PageLoader } from '../components/ui/States'
import { site } from '../config/site'
import { useCart } from '../context/CartContext'
import { categories } from '../data/categories'
import { useAsync } from '../hooks/useAsync'
import { usePageTitle } from '../hooks/usePageTitle'
import { getProduct, getRelatedProducts } from '../services/api'
import { formatPrice } from '../utils/format'
import { getProductImages } from '../utils/images'

export default function Product() {
  const { slug } = useParams()
  const { status, data: product, reload } = useAsync(() => getProduct(slug), [slug])
  usePageTitle(product?.name ?? 'Product')

  if (status === 'loading') return <PageLoader />
  if (status === 'error') return <div className="wrap"><ErrorMessage onRetry={reload} what="product" /></div>
  if (!product) {
    return (
      <div className="wrap">
        <Message as="h1" title="We can’t find that piece" action={<Button to="/shop">Shop everything</Button>}>
          It may have sold out or moved. The rest of the shop is still here.
        </Message>
      </div>
    )
  }
  return <Details key={product.id} product={product} />
}

function Details({ product }) {
  const { name, price, colors, sizes, soldOut, description, fabric, care, category, sizeGuide } = product
  const [params, setParams] = useSearchParams()
  const color = colors.find((c) => c.id === params.get('color')) ?? colors[0]
  const [size, setSize] = useState(sizes.length === 1 ? sizes[0] : '')
  const [quantity, setQuantity] = useState(1)
  const [error, setError] = useState('')
  const [guide, setGuide] = useState(false)
  const { addItem } = useCart()
  const categoryName = categories.find((c) => c.id === category).name

  const add = () => {
    if (!size) return setError('Choose a size to add this to your cart.')
    addItem(product, { color, size, quantity })
  }

  return (
    <>
      <div className="wrap grid gap-x-16 gap-y-8 pt-5 lg:grid-cols-[1.25fr_1fr] lg:pt-10">
        <ProductGallery key={color.id} images={getProductImages(product, color.id)} />

        <div className="lg:sticky lg:top-28 lg:self-start">
          <nav aria-label="Breadcrumb">
            <ol className="flex gap-2 text-sm text-muted">
              <li><Link to="/shop" className="hover:text-accent-hover">Shop</Link></li>
              <li aria-hidden="true">/</li>
              <li><Link to={`/shop?category=${category}`} className="hover:text-accent-hover">{categoryName}</Link></li>
            </ol>
          </nav>
          <h1 className="mt-3 text-title">{name}</h1>
          <p className="mt-3 text-xl text-accent tabular-nums">{formatPrice(price)}</p>
          <p className="mt-6 max-w-prose text-ink/85">{description}</p>

          <div className="mt-8 grid gap-7">
            <ColorPicker colors={colors} value={color} onChange={(c) => setParams({ color: c.id }, { replace: true })} />
            <SizePicker
              sizes={sizes}
              soldOut={soldOut}
              value={size}
              error={error}
              onChange={(s) => {
                setSize(s)
                setError('')
              }}
              action={sizeGuide && <button type="button" aria-haspopup="dialog" onClick={() => setGuide(true)} className="stitch-link text-sm text-accent">Size guide</button>}
            />
            <div className="flex flex-wrap gap-3">
              <QuantityStepper value={quantity} onChange={setQuantity} />
              <Button onClick={add} className="flex-1 px-4! whitespace-nowrap">Add to cart</Button>
              <WishlistButton product={product} className="size-12! border border-line hover:border-accent" />
            </div>
          </div>

          <div className="mt-10 border-t border-line">
            {[
              ['Fabric and size', fabric],
              ['Care', care],
              ['Delivery', `${formatPrice(site.delivery.fee)} across Pakistan, free on orders of ${formatPrice(site.delivery.freeOver)} or more.`],
            ].map(([title, text], i) => (
              <details key={title} open={i === 0} className="group border-b border-line">
                <summary className="flex list-none items-center justify-between py-4 font-serif text-xl hover:text-accent-hover [&::-webkit-details-marker]:hidden">
                  {title}
                  <span aria-hidden="true" className="text-accent transition-transform duration-200 group-open:rotate-45">+</span>
                </summary>
                <p className="pb-5 text-muted">{text}</p>
              </details>
            ))}
          </div>
        </div>
      </div>
      <Related product={product} />
      <SizeGuide id={sizeGuide} open={guide} onClose={() => setGuide(false)} />
    </>
  )
}

function Related({ product }) {
  const { status, data, reload } = useAsync(() => getRelatedProducts(product), [product.id])
  return (
    <section aria-labelledby="related" className="wrap pt-24 lg:pt-36">
      <h2 id="related" className="mb-8 text-title lg:mb-12">You might also like</h2>
      <ProductGrid status={status} products={data ?? []} onRetry={reload} skeletons={4} className="grid grid-cols-2 gap-x-3 gap-y-10 sm:gap-x-6 lg:grid-cols-4" />
    </section>
  )
}
