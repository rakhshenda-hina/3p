import { useEffect, useRef, useState } from 'react'
import { Search, SlidersHorizontal, X } from 'lucide-react'
import { useSearchParams } from 'react-router-dom'
import ProductGrid from '../components/product/ProductGrid'
import Filters from '../components/shop/Filters'
import Button from '../components/ui/Button'
import Dialog from '../components/ui/Dialog'
import { Message } from '../components/ui/States'
import { categories } from '../data/categories'
import { useAsync } from '../hooks/useAsync'
import { usePageTitle } from '../hooks/usePageTitle'
import { getProducts } from '../services/api'
import { SORTS, filterProducts, getFacets } from '../utils/filters'
import { formatPrice, pluralize } from '../utils/format'

const list = (value) => (value ? value.split(',') : [])

/** All filters live in the URL, so a filtered view can be shared or bookmarked. */
function useShopFilters() {
  const [params, setParams] = useSearchParams()
  const filters = {
    category: params.get('category') ?? '',
    sizes: list(params.get('size')),
    colors: list(params.get('color')),
    maxPrice: Number(params.get('max')) || 0,
    query: params.get('q') ?? '',
    sort: params.get('sort') ?? 'newest',
  }
  const update = (changes) =>
    setParams((prev) => {
      const next = new URLSearchParams(prev)
      Object.entries(changes).forEach(([key, value]) => (value ? next.set(key, value) : next.delete(key)))
      return next
    }, { replace: true })
  const toggle = (key, value) => {
    const now = list(params.get(key))
    update({ [key]: (now.includes(value) ? now.filter((v) => v !== value) : [...now, value]).join(',') })
  }
  const clear = () => update({ size: '', color: '', max: '', q: '' })
  return { filters, update, toggle, clear }
}

export default function Shop() {
  const { filters, update, toggle, clear } = useShopFilters()
  const { category, sizes, colors, maxPrice, query, sort } = filters
  const { status, data, reload } = useAsync(getProducts, [])
  const [drawer, setDrawer] = useState(false)
  const current = categories.find((c) => c.id === category)
  usePageTitle(current?.name ?? 'Shop')

  const first = useRef(true)
  useEffect(() => {
    if (first.current) first.current = false
    else window.scrollTo(0, 0)
  }, [category])

  const products = data ?? []
  const results = filterProducts(products, filters)
  const facets = getFacets(category ? products.filter((p) => p.category === category) : products)

  const allColors = getFacets(products).colors

  const chips = [
    query && { label: `“${query}”`, remove: () => update({ q: '' }) },
    ...sizes.map((s) => ({ label: `Size ${s}`, remove: () => toggle('size', s) })),
    ...colors.map((id) => ({ label: allColors.find((c) => c.id === id)?.name ?? id, remove: () => toggle('color', id) })),
    maxPrice && { label: `Up to ${formatPrice(maxPrice)}`, remove: () => update({ max: '' }) },
  ].filter(Boolean)
  const panel = { filters, facets, update, toggle }

  return (
    <div className="wrap pt-10 lg:pt-16">
      <h1 className="text-display">{current?.name ?? 'Everything'}</h1>
      <p className="mt-4 text-lg text-muted">{current?.line ?? 'Every piece for men, women and children, with accessories.'}</p>

      <div className="mt-10 flex flex-wrap items-center gap-3 lg:mt-14">
        <label className="flex min-w-0 flex-1 basis-60 items-center border border-line bg-card pl-4 focus-within:border-accent lg:max-w-sm">
          <Search size={18} strokeWidth={1.5} aria-hidden="true" className="shrink-0 text-muted" />
          <span className="sr-only">Search this page</span>
          <input type="search" value={query} onChange={(e) => update({ q: e.target.value })} placeholder="Search" className="h-12 min-w-0 flex-1 bg-transparent px-3 outline-none placeholder:text-muted" />
        </label>
        <button type="button" aria-haspopup="dialog" onClick={() => setDrawer(true)} className="flex h-[3.125rem] flex-1 items-center justify-center gap-2 border border-line bg-card px-5 hover:border-accent sm:flex-none lg:hidden">
          <SlidersHorizontal size={18} strokeWidth={1.5} aria-hidden="true" /> Filters
        </button>
        <label className="flex-1 sm:ml-auto sm:flex-none">
          <span className="sr-only">Sort by</span>
          <select value={sort} onChange={(e) => update({ sort: e.target.value })} className="h-[3.125rem] w-full border border-line bg-card px-3 hover:border-accent">
            {SORTS.map((s) => <option key={s.id} value={s.id}>{s.label}</option>)}
          </select>
        </label>
      </div>

      <div className="mt-8 grid gap-x-12 lg:grid-cols-[15rem_minmax(0,1fr)]">
        <aside aria-label="Filters" className="hidden lg:block">
          <Filters {...panel} idPrefix="side" />
        </aside>
        <div>
          <div className="mb-6 flex min-h-11 flex-wrap items-center gap-2">
            <p role="status" className="mr-3 text-muted">{status === 'ready' ? pluralize(results.length, 'piece') : status === 'loading' ? 'Loading' : ''}</p>
            {chips.map(({ label, remove }) => (
              <button key={label} type="button" aria-label={`Remove filter ${label}`} onClick={remove} className="flex min-h-9 items-center gap-2 border border-dashed border-accent/70 px-3 text-sm hover:text-accent-hover">
                {label}<X size={14} strokeWidth={1.5} aria-hidden="true" />
              </button>
            ))}
            {chips.length > 1 && <button type="button" onClick={clear} className="px-2 py-2 text-sm text-accent underline underline-offset-4">Clear all</button>}
          </div>
          {status === 'ready' && !results.length ? (
            <Message title="No pieces match" action={<Button variant="outline" onClick={clear}>Clear filters</Button>}>
              Remove a filter, or search for a type of clothing such as kurta, coat or shirt.
            </Message>
          ) : (
            <ProductGrid status={status} products={results} onRetry={reload} as="h2" />
          )}
        </div>
      </div>

      <Dialog open={drawer} onClose={() => setDrawer(false)} title="Filters" placement="left"
        footer={
          <div className="grid grid-cols-2 gap-3">
            <Button variant="outline" onClick={clear} className="px-3!">Clear</Button>
            <Button onClick={() => setDrawer(false)} className="px-3!">Show {results.length}</Button>
          </div>
        }>
        <div className="px-6 pt-2"><Filters {...panel} idPrefix="drawer" /></div>
      </Dialog>
    </div>
  )
}
