import { useEffect, useState } from 'react'
import { describe } from '../components/cart/CartLine'
import { Totals } from '../components/cart/CartTotals'
import Button from '../components/ui/Button'
import Field from '../components/ui/Field'
import Image from '../components/ui/Image'
import { Message } from '../components/ui/States'
import { site } from '../config/site'
import { useCart } from '../context/CartContext'
import { useForm } from '../hooks/useForm'
import { usePageTitle } from '../hooks/usePageTitle'
import { placeOrder } from '../services/api'
import { formatPrice } from '../utils/format'
import { getProductImages } from '../utils/images'
import { readStorage, writeStorage } from '../utils/storage'
import { rules } from '../utils/validation'

const DRAFT = '3p-checkout'
const EMPTY = { name: '', phone: '', email: '', address: '', city: '', province: '', postalCode: '', notes: '' }
const PROVINCES = ['Azad Jammu and Kashmir', 'Balochistan', 'Gilgit-Baltistan', 'Islamabad Capital Territory', 'Khyber Pakhtunkhwa', 'Punjab', 'Sindh']

export default function Checkout() {
  usePageTitle('Checkout')
  const cart = useCart()
  const [order, setOrder] = useState(null)
  const [payment, setPayment] = useState('cod')
  const [status, setStatus] = useState('idle')
  const { values, errors, field, submit, formRef } = useForm({ ...EMPTY, ...readStorage(DRAFT, {}, 'sessionStorage') }, rules.checkout)

  // A refresh keeps what was typed. Card details are never stored.
  useEffect(() => writeStorage(DRAFT, order ? null : values, 'sessionStorage'), [values, order])

  if (order) return <Confirmation order={order} />
  if (!cart.items.length) {
    return (
      <div className="wrap">
        <Message as="h1" title="There’s nothing to check out" action={<Button to="/shop">Shop everything</Button>}>
          Add a piece to your cart first.
        </Message>
      </div>
    )
  }

  const onSubmit = async (e) => {
    e.preventDefault()
    if (status === 'sending' || !submit()) return
    setStatus('sending')
    try {
      const { items, subtotal, delivery, total } = cart
      const placed = await placeOrder({ shipping: values, payment, items, subtotal, delivery, total })
      setOrder(placed)
      cart.clear()
      window.scrollTo(0, 0)
    } catch {
      setStatus('error')
    }
  }
  const problems = Object.keys(errors).length

  return (
    <div className="wrap pt-10 lg:pt-16">
      <h1 className="text-display">Checkout</h1>
      <form ref={formRef} noValidate onSubmit={onSubmit} className="mt-10 grid gap-x-16 gap-y-12 lg:grid-cols-[minmax(0,1fr)_26rem]">
        <div className="grid gap-14">
          <fieldset>
            <legend className="mb-6 font-serif text-heading">Where should it go?</legend>
            <div className="grid gap-5 sm:grid-cols-2">
              <Field label="Full name" autoComplete="name" className="sm:col-span-2" {...field('name')} />
              <Field label="Mobile number" type="tel" autoComplete="tel" placeholder="0300 1234567" hint="The courier will call this number." {...field('phone')} />
              <Field label="Email" type="email" autoComplete="email" {...field('email')} />
              <Field label="Address" autoComplete="street-address" placeholder="House number, street, area" className="sm:col-span-2" {...field('address')} />
              <Field label="City" autoComplete="address-level2" {...field('city')} />
              <Field as="select" label="Province or territory" autoComplete="address-level1" {...field('province')}>
                <option value="">Choose</option>
                {PROVINCES.map((p) => <option key={p}>{p}</option>)}
              </Field>
              <Field label="Postal code" optional inputMode="numeric" autoComplete="postal-code" {...field('postalCode')} />
              <Field as="textarea" rows={3} label="Delivery notes" optional placeholder="A landmark, or a good time to deliver" className="sm:col-span-2" {...field('notes')} />
            </div>
          </fieldset>

          <fieldset>
            <legend className="mb-6 font-serif text-heading">How will you pay?</legend>
            <div className="grid gap-3">
              <PaymentOption id="cod" label="Cash on Delivery" note="Pay the courier when your order arrives." value={payment} onChange={setPayment} />
              <PaymentOption id="card" label="Debit or credit card" note="Card payment is not connected yet." value={payment} onChange={setPayment}>
                <div className="grid grid-cols-2 gap-5 px-5 pb-6">
                  <p className="col-span-2 border border-dashed border-accent/60 px-4 py-3 text-sm">These fields show the design only, so they are switched off. No card will be charged.</p>
                  <Field label="Card number" placeholder="0000 0000 0000 0000" disabled className="col-span-2" />
                  <Field label="Expiry" placeholder="MM / YY" disabled />
                  <Field label="Security code" placeholder="000" disabled />
                </div>
              </PaymentOption>
            </div>
          </fieldset>
        </div>

        <section aria-label="Order summary" className="self-start bg-card p-6 lg:sticky lg:top-28 lg:p-8">
          <h2 className="text-heading">Your order</h2>
          <OrderItems items={cart.items} />
          <Totals {...cart} />
          {problems > 0 && <p role="alert" className="mt-6 text-sm text-error">{problems === 1 ? 'One field needs' : `${problems} fields need`} your attention.</p>}
          {status === 'error' && <p role="alert" className="mt-6 text-sm text-error">Your order wasn’t placed. Check your connection and try again: nothing you typed is lost.</p>}
          <Button type="submit" disabled={status === 'sending'} className="mt-6 w-full">{status === 'sending' ? 'Placing your order' : 'Place order'}</Button>
          {site.demoMode && <p className="mt-4 text-sm text-muted">Demo shop: no order is sent and no payment is taken.</p>}
        </section>
      </form>
    </div>
  )
}

function PaymentOption({ id, label, note, value, onChange, children }) {
  const selected = value === id
  return (
    <div className={`border bg-card transition-colors ${selected ? 'border-accent' : 'border-line hover:border-muted'}`}>
      <label className="flex items-center gap-4 p-5">
        <input type="radio" name="payment" checked={selected} onChange={() => onChange(id)} className="size-4 shrink-0 accent-gold" />
        <span>
          <span className="block">{label}</span>
          <span className="block text-sm text-muted">{note}</span>
        </span>
      </label>
      {selected && children}
    </div>
  )
}

function OrderItems({ items }) {
  return (
    <ul className="my-6 grid gap-4 border-b border-line pb-6">
      {items.map((item) => (
        <li key={item.key} className="flex gap-4">
          <span className="relative h-20 w-16 shrink-0 overflow-hidden bg-paper">
            <Image {...getProductImages(item, item.color.id)[0]} sizes="64px" alt="" />
          </span>
          <span className="min-w-0 flex-1">
            <span className="block font-serif text-lg leading-tight">{item.name}</span>
            <span className="block text-sm text-muted">{describe(item)}</span>
            <span className="block text-sm text-muted">Quantity {item.quantity}</span>
          </span>
          <span className="tabular-nums">{formatPrice(item.price * item.quantity)}</span>
        </li>
      ))}
    </ul>
  )
}

function Confirmation({ order }) {
  const { shipping } = order
  return (
    <div className="wrap grid gap-x-16 gap-y-10 pt-10 lg:grid-cols-[minmax(0,1fr)_26rem] lg:pt-16">
      <div>
        <h1 className="max-w-[10ch] text-display">{site.demoMode ? 'Demo order complete' : 'Your order is placed'}</h1>
        <p role="status" className="mt-6 max-w-lg text-lg">
          {site.demoMode
            ? `This is what a customer would see as order ${order.number}. Nothing was sent and no payment was taken.`
            : `Order ${order.number}. A confirmation is on its way to ${shipping.email}.`}
        </p>
        <h2 className="mt-10 text-2xl">Delivering to</h2>
        <address className="mt-2 text-muted not-italic">
          {shipping.name}<br />{shipping.address}<br />{[shipping.city, shipping.province, shipping.postalCode].filter(Boolean).join(', ')}<br />{shipping.phone}
        </address>
        <h2 className="mt-8 text-2xl">Payment</h2>
        <p className="mt-2 text-muted">{order.payment === 'cod' ? `Cash on Delivery, ${formatPrice(order.total)}` : 'Card (design preview, not charged)'}</p>
        <Button to="/shop" className="mt-10">Keep shopping</Button>
      </div>
      <section aria-label="Order summary" className="self-start bg-card p-6 lg:p-8">
        <OrderItems items={order.items} />
        <Totals {...order} />
      </section>
    </div>
  )
}
