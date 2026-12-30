import CartLine from '../components/cart/CartLine'
import { DeliveryProgress, Totals } from '../components/cart/CartTotals'
import Button, { TextLink } from '../components/ui/Button'
import { Message } from '../components/ui/States'
import { useCart } from '../context/CartContext'
import { usePageTitle } from '../hooks/usePageTitle'

export default function Cart() {
  usePageTitle('Cart')
  const cart = useCart()

  if (!cart.items.length) {
    return (
      <div className="wrap">
        <Message as="h1" title="Your cart is empty" action={<Button to="/shop">Shop everything</Button>}>
          Pieces you add will wait here, even if you close the page.
        </Message>
      </div>
    )
  }

  return (
    <div className="wrap pt-10 lg:pt-16">
      <h1 className="text-display">Cart</h1>
      <div className="mt-8 grid gap-x-16 gap-y-10 lg:grid-cols-[minmax(0,1fr)_24rem]">
        <ul className="border-t border-line">{cart.items.map((item) => <CartLine key={item.key} item={item} large />)}</ul>
        <section aria-label="Order total" className="grid gap-7 self-start bg-card p-6 lg:sticky lg:top-28 lg:p-8">
          <DeliveryProgress />
          <Totals {...cart} />
          <Button to="/checkout">Check out</Button>
          <TextLink to="/shop" className="justify-self-center">Keep shopping</TextLink>
        </section>
      </div>
    </div>
  )
}
