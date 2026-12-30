import { useEffect, useRef, useState } from 'react'
import { useReducedMotion } from 'framer-motion'
import { motionSettings } from '../config/motion'

/**
 * True while the element crosses the middle of the screen, so a picture can
 * show its second photo as the visitor scrolls past it.
 */
export function useSwapOnScroll(on = true) {
  const ref = useRef(null)
  const [swapped, setSwapped] = useState(false)
  const still = useReducedMotion() || !motionSettings.enabled || !motionSettings.swapPhotosOnScroll

  useEffect(() => {
    if (!on || still || !ref.current) return setSwapped(false)
    // Only a band across the middle of the screen counts.
    const watcher = new IntersectionObserver(([entry]) => setSwapped(entry.isIntersecting), { rootMargin: '-48% 0px -38% 0px' })
    watcher.observe(ref.current)
    return () => watcher.disconnect()
  }, [on, still])

  return [ref, swapped]
}
