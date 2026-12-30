import { Link } from 'react-router-dom'
import { useCart } from '../../context/CartContext'
import { formatPrice } from '../../utils/format'
import { getProductImages } from '../../utils/images'
import Image from '../ui/Image'
import QuantityStepper from '../ui/QuantityStepper'

export function describe(item) {
  return item.size === 'One size' ? item.color.name : `${item.color.name}, size ${item.size}`
}

export default function CartLine({ item, large = false }) {
  const { setQuantity, removeItem } = useCart()
  const [image] = getProductImages(item, item.color.id)
  return (
    <li className="flex gap-4 border-b border-line py-5 sm:gap-6">
      <Link to={`/product/${item.slug}?color=${item.color.id}`} tabIndex={-1} aria-hidden="true"
        className={`relative aspect-[4/5] shrink-0 self-start overflow-hidden bg-paper ${large ? 'w-28 sm:w-36' : 'w-24'}`}>
        <Image {...image} sizes="150px" />
      </Link>
      <div className="flex min-w-0 flex-1 flex-col">
        <div className="flex flex-wrap justify-between gap-x-4">
          <Link to={`/product/${item.slug}?color=${item.color.id}`} className={`font-serif leading-tight hover:text-accent-hover ${large ? 'text-2xl sm:text-3xl' : 'text-xl'}`}>{item.name}</Link>
          <p className="tabular-nums">{formatPrice(item.price * item.quantity)}</p>
        </div>
        <p className="mt-1 text-sm text-muted">{describe(item)}</p>
        <div className="mt-auto flex flex-wrap items-center gap-x-5 gap-y-2 pt-4">
          <QuantityStepper value={item.quantity} onChange={(n) => setQuantity(item.key, n)} label={`Quantity of ${item.name}`} />
          <button type="button" aria-label={`Remove ${item.name}`} onClick={() => removeItem(item.key)} className="py-2 text-sm text-muted underline underline-offset-4 hover:text-accent-hover">Remove</button>
        </div>
      </div>
    </li>
  )
}
