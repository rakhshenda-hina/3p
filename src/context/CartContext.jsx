import { createContext, useCallback, useContext, useMemo } from 'react'
import { site } from '../config/site'
import { useStoredState } from '../hooks/useStoredState'
import { useUI } from './UIContext'

const CartContext = createContext(null)
export const useCart = () => useContext(CartContext)

const clamp = (n) => Math.min(site.maxQuantity, Math.max(1, n))
const isValid = (v) => Array.isArray(v) && v.every((i) => i && i.key && i.slug && i.price >= 0 && i.quantity > 0)

export function CartProvider({ children }) {
  const [items, setItems] = useStoredState('3p-cart-v2', [], isValid)
  const { open } = useUI()

  const addItem = useCallback(
    (product, { color, size, quantity = 1 }) => {
      const key = [product.id, color.id, size].join('|')
      setItems((list) => {
        const found = list.find((i) => i.key === key)
        if (found) return list.map((i) => (i.key === key ? { ...i, quantity: clamp(i.quantity + quantity) } : i))
        const { id, slug, name, price, images } = product
        return [...list, { key, productId: id, slug, name, price, images, color, size, quantity: clamp(quantity) }]
      })
      open('cart')
    },
    [setItems, open],
  )

  const setQuantity = useCallback(
    (key, quantity) => setItems((list) => list.map((i) => (i.key === key ? { ...i, quantity: clamp(quantity) } : i))),
    [setItems],
  )
  const removeItem = useCallback((key) => setItems((list) => list.filter((i) => i.key !== key)), [setItems])
  const clear = useCallback(() => setItems([]), [setItems])

  const value = useMemo(() => {
    const subtotal = items.reduce((sum, i) => sum + i.price * i.quantity, 0)
    const { fee, freeOver } = site.delivery
    const delivery = !items.length || subtotal >= freeOver ? 0 : fee
    return {
      items,
      count: items.reduce((sum, i) => sum + i.quantity, 0),
      subtotal,
      delivery,
      total: subtotal + delivery,
      leftForFree: Math.max(0, freeOver - subtotal),
      addItem,
      setQuantity,
      removeItem,
      clear,
    }
  }, [items, addItem, setQuantity, removeItem, clear])

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>
}
