import { useCart } from '../../context/CartContext'
import { site } from '../../config/site'
import { formatPrice } from '../../utils/format'

export function Totals({ subtotal, delivery, total }) {
  return (
    <dl className="grid grid-cols-[1fr_auto] gap-y-2 tabular-nums">
      <dt className="text-muted">Subtotal</dt>
      <dd className="text-right">{formatPrice(subtotal)}</dd>
      <dt className="text-muted">Delivery</dt>
      <dd className="text-right">{delivery ? formatPrice(delivery) : 'Free'}</dd>
      <dt className="mt-2 font-serif text-2xl">Total</dt>
      <dd className="mt-2 text-right font-serif text-2xl">{formatPrice(total)}</dd>
    </dl>
  )
}

/** A seam that gets sewn as the cart approaches free delivery. */
export function DeliveryProgress() {
  const { subtotal, leftForFree } = useCart()
  const done = Math.min(100, (subtotal / site.delivery.freeOver) * 100)
  return (
    <div>
      <p className="text-sm">{leftForFree ? `Add ${formatPrice(leftForFree)} for free delivery` : 'Delivery is free on this order'}</p>
      <div aria-hidden="true" className="relative mt-3 h-[1.5px] bg-line">
        <div className="stitch absolute inset-0 transition-[clip-path] duration-500" style={{ clipPath: `inset(0 ${100 - done}% 0 0)` }} />
      </div>
    </div>
  )
}
