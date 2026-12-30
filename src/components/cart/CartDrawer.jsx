import { useCart } from '../../context/CartContext'
import { useUI } from '../../context/UIContext'
import { formatPrice, pluralize } from '../../utils/format'
import Button from '../ui/Button'
import Dialog from '../ui/Dialog'
import CartLine from './CartLine'
import { DeliveryProgress } from './CartTotals'

export default function CartDrawer() {
  const { panel, close } = useUI()
  const { items, count, subtotal } = useCart()

  const footer = items.length > 0 && (
    <div className="grid gap-5">
      <DeliveryProgress />
      <p className="flex justify-between font-serif text-2xl tabular-nums"><span>Subtotal</span><span>{formatPrice(subtotal)}</span></p>
      <div className="grid grid-cols-2 gap-3">
        <Button to="/cart" variant="outline" onClick={close} className="px-3!">View cart</Button>
        <Button to="/checkout" onClick={close} className="px-3!">Check out</Button>
      </div>
    </div>
  )

  return (
    <Dialog open={panel === 'cart'} onClose={close} title="Cart" footer={footer}>
      {items.length ? (
        <div className="px-6">
          <p aria-live="polite" className="text-sm text-muted">{pluralize(count, 'item')}</p>
          <ul>{items.map((item) => <CartLine key={item.key} item={item} />)}</ul>
        </div>
      ) : (
        <div className="grid justify-items-start gap-5 px-6 pt-8">
          <p className="font-serif text-3xl leading-tight">Nothing in here yet</p>
          <p className="text-muted">Pieces you add will wait here, even if you close the page.</p>
          <Button to="/shop" onClick={close}>Shop everything</Button>
        </div>
      )}
    </Dialog>
  )
}
