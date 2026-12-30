import { createContext, useContext, useEffect } from 'react'
import { flushSync } from 'react-dom'
import { defaultTheme, themes } from '../config/themes'
import { useStoredState } from '../hooks/useStoredState'

const ThemeContext = createContext(null)
export const useTheme = () => useContext(ThemeContext)

const isValid = (id) => themes.some((t) => t.id === id)
const apply = (id) => (document.documentElement.dataset.theme = id)

export function ThemeProvider({ children }) {
  const [theme, setStored] = useStoredState('3p-theme', defaultTheme, isValid)

  useEffect(() => {
    apply(theme)
  }, [theme])

  /** The new colours spread out in a circle from the point { x, y }. */
  const setTheme = (id, point) => {
    if (id === theme) return
    const update = () => {
      flushSync(() => setStored(id))
      apply(id)
    }
    const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (!document.startViewTransition || still || !point) return update()

    const { x, y } = point
    const radius = Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y))
    document
      .startViewTransition(update)
      .ready.then(() =>
        document.documentElement.animate(
          { clipPath: [`circle(0px at ${x}px ${y}px)`, `circle(${radius}px at ${x}px ${y}px)`] },
          { duration: 700, easing: 'cubic-bezier(0.22, 0.8, 0.24, 1)', pseudoElement: '::view-transition-new(root)' },
        ),
      )
      .catch(() => {}) // the colours have changed even if the effect was skipped
  }

  return <ThemeContext.Provider value={{ theme, setTheme }}>{children}</ThemeContext.Provider>
}
