import { useState } from 'react'
import { Search, X } from 'lucide-react'
import { Link, useNavigate } from 'react-router-dom'
import { useUI } from '../../context/UIContext'
import { useAsync } from '../../hooks/useAsync'
import { getProducts } from '../../services/api'
import { searchProducts } from '../../utils/filters'
import { formatPrice, pluralize } from '../../utils/format'
import { getProductImages } from '../../utils/images'
import { IconButton } from '../ui/Button'
import Dialog from '../ui/Dialog'
import Image from '../ui/Image'

export default function SearchOverlay() {
  const { panel, close } = useUI()
  return (
    <Dialog open={panel === 'search'} onClose={close} title="Search" placement="top" hideHeader>
      <SearchPanel close={close} />
    </Dialog>
  )
}

function SearchPanel({ close }) {
  const [query, setQuery] = useState('')
  const navigate = useNavigate()
  const { data, status, reload } = useAsync(getProducts, [])
  const text = query.trim()
  const results = text && data ? searchProducts(data, text) : []

  const submit = (e) => {
    e.preventDefault()
    if (!text) return
    close()
    navigate(`/shop?q=${encodeURIComponent(text)}`)
  }

  return (
    <div className="wrap py-6 lg:py-10">
      <form role="search" onSubmit={submit} className="flex items-center gap-2 border-b border-accent/60 focus-within:border-accent-hover">
        <Search size={24} strokeWidth={1.5} aria-hidden="true" className="shrink-0 text-accent" />
        <input
          data-autofocus
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          aria-label="Search products"
          placeholder="Try kurta, coat or camel"
          className="min-w-0 flex-1 bg-transparent px-2 py-3 font-serif text-2xl outline-none placeholder:text-muted sm:text-4xl [&::-webkit-search-cancel-button]:hidden"
        />
        <IconButton label="Close search" onClick={close}>
          <X size={24} strokeWidth={1.5} />
        </IconButton>
      </form>

      <div aria-live="polite" className="pt-6">
        {status === 'error' && (
          <p className="text-muted">
            Search didn’t load. <button type="button" onClick={reload} className="text-accent underline">Try again</button>
          </p>
        )}
        {text && status === 'loading' && <p className="text-muted">Searching</p>}
        {text && data && !results.length && <p className="text-muted">Nothing matches “{text}”. Try a colour or a type of clothing.</p>}
        {results.length > 0 && (
          <>
            <ul className="grid gap-x-8 gap-y-4 sm:grid-cols-2 lg:grid-cols-3">
              {results.slice(0, 6).map((p) => (
                <li key={p.id}>
                  <Link to={`/product/${p.slug}`} onClick={close} className="group flex items-center gap-4">
                    <span className="relative h-24 w-[4.8rem] shrink-0 overflow-hidden bg-paper">
                      <Image {...getProductImages(p, p.colors[0].id)[0]} sizes="80px" alt="" />
                    </span>
                    <span>
                      <span className="block font-serif text-xl leading-tight group-hover:text-accent-hover">{p.name}</span>
                      <span className="text-sm text-muted">{formatPrice(p.price)}</span>
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
            <button type="button" onClick={submit} className="stitch-link mt-7 py-1 text-accent">
              See all {pluralize(results.length, 'result')}
            </button>
          </>
        )}
      </div>
    </div>
  )
}
