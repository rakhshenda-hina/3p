import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react'
import { useLocation } from 'react-router-dom'

const UIContext = createContext(null)
export const useUI = () => useContext(UIContext)

/** One panel at a time: 'cart' | 'menu' | 'search' | null. Closes when the page changes. */
export function UIProvider({ children }) {
  const [panel, setPanel] = useState(null)
  const location = useLocation()

  useEffect(() => setPanel(null), [location])

  const open = useCallback((name) => setPanel(name), [])
  const close = useCallback(() => setPanel(null), [])
  const value = useMemo(() => ({ panel, open, close }), [panel, open, close])
  return <UIContext.Provider value={value}>{children}</UIContext.Provider>
}
