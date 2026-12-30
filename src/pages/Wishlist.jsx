import ProductGrid from '../components/product/ProductGrid'
import Button from '../components/ui/Button'
import { Message } from '../components/ui/States'
import { useWishlist } from '../context/WishlistContext'
import { useAsync } from '../hooks/useAsync'
import { usePageTitle } from '../hooks/usePageTitle'
import { getProducts } from '../services/api'

export default function Wishlist() {
  usePageTitle('Wishlist')
  const { ids } = useWishlist()
  const { status, data, reload } = useAsync(getProducts, [])

  if (!ids.length) {
    return (
      <div className="wrap">
        <Message as="h1" title="Nothing saved yet" action={<Button to="/shop">Shop everything</Button>}>
          Press the heart on any piece and it will be kept here.
        </Message>
      </div>
    )
  }
  return (
    <div className="wrap pt-10 lg:pt-16">
      <h1 className="mb-10 text-display">Wishlist</h1>
      <ProductGrid status={status} products={(data ?? []).filter((p) => ids.includes(p.id))} onRetry={reload} skeletons={ids.length} as="h2" className="grid grid-cols-2 gap-x-3 gap-y-10 sm:gap-x-6 md:grid-cols-3 lg:grid-cols-4" />
    </div>
  )
}
