import BestSellers from '../components/home/BestSellers'
import BrandStory from '../components/home/BrandStory'
import Categories from '../components/home/Categories'
import Hero from '../components/home/Hero'
import NewArrivals from '../components/home/NewArrivals'
import Newsletter from '../components/home/Newsletter'
import ScrollWords from '../components/home/ScrollWords'
import { useAsync } from '../hooks/useAsync'
import { usePageTitle } from '../hooks/usePageTitle'
import { getProducts } from '../services/api'
import { filterProducts } from '../utils/filters'

const NO_FILTERS = { sizes: [], colors: [], query: '' }

export default function Home() {
  usePageTitle()
  const { status, data, reload } = useAsync(getProducts, [])
  const products = data ?? []
  const fresh = filterProducts(products.filter((p) => p.isNew), { ...NO_FILTERS, sort: 'newest' }).slice(0, 8)
  const best = products.filter((p) => p.bestSeller)
  // Lead with a piece that new arrivals does not open with.
  const lead = best.find((p) => !p.isNew && p.category === 'women') ?? best[0]
  const bestOrdered = lead ? [lead, ...best.filter((p) => p !== lead && !p.isNew), ...best.filter((p) => p !== lead && p.isNew)] : []

  return (
    <>
      <Hero />
      <Categories />
      <NewArrivals status={status} products={fresh} onRetry={reload} />
      <ScrollWords />
      <BestSellers status={status} products={bestOrdered} onRetry={reload} />
      <BrandStory />
      <Newsletter />
    </>
  )
}
