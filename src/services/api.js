/**
 * THE BACKEND SEAM. Every request the site makes goes through this file.
 * To connect a backend, replace each function body with a fetch call that
 * returns the same shape, for example:
 *
 *   export const getProducts = () => request('/products')
 *
 * Set VITE_SIMULATE_ERROR=true in .env.local to see every error state.
 */
import { products } from '../data/products'

const wait = (ms) => new Promise((resolve) => setTimeout(resolve, ms))

async function mock(getValue, ms = 350) {
  await wait(ms)
  if (import.meta.env.VITE_SIMULATE_ERROR === 'true') throw new Error('Simulated network error')
  return getValue()
}

export const getProducts = () => mock(() => products)

/** Resolves to null when the product does not exist. */
export const getProduct = (slug) => mock(() => products.find((p) => p.slug === slug) ?? null)

export const getRelatedProducts = (product, limit = 4) =>
  mock(() => {
    const others = products.filter((p) => p.id !== product.id)
    const same = others.filter((p) => p.category === product.category)
    const rest = others.filter((p) => p.category !== product.category && p.bestSeller)
    return [...same, ...rest].slice(0, limit)
  })

export const subscribeToNewsletter = (email) => mock(() => ({ email }), 600)

export const sendContactMessage = (message) => mock(() => ({ received: true, message }), 700)

/** Card details must never pass through here: use your payment provider's own fields. */
export const placeOrder = (order) =>
  mock(() => ({ ...order, number: `3P-${Date.now().toString().slice(-6)}` }), 900)
