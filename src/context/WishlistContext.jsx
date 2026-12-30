import { createContext, useCallback, useContext, useMemo } from 'react'
import { useStoredState } from '../hooks/useStoredState'
import { useToast } from './ToastContext'

const WishlistContext = createContext(null)
export const useWishlist = () => useContext(WishlistContext)

const isValid = (v) => Array.isArray(v) && v.every((id) => typeof id === 'string')

export function WishlistProvider({ children }) {
  const [ids, setIds] = useStoredState('3p-wishlist-v2', [], isValid)
  const toast = useToast()

  const toggle = useCallback(
    (product) => {
      const saved = ids.includes(product.id)
      setIds(saved ? ids.filter((id) => id !== product.id) : [...ids, product.id])
      toast(saved ? `${product.name} removed from your wishlist` : `${product.name} saved to your wishlist`)
    },
    [ids, setIds, toast],
  )

  const value = useMemo(() => ({ ids, count: ids.length, has: (id) => ids.includes(id), toggle }), [ids, toggle])
  return <WishlistContext.Provider value={value}>{children}</WishlistContext.Provider>
}
