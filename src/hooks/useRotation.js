import { useEffect, useState } from 'react'

/** Counts 0, 1, 2… and back to 0, one step every `seconds`, while `running`. */
export function useRotation(count, seconds, running) {
  const [index, setIndex] = useState(0)
  useEffect(() => {
    if (!running || count < 2) return
    const timer = setTimeout(() => setIndex((i) => (i + 1) % count), seconds * 1000)
    return () => clearTimeout(timer)
  }, [index, count, seconds, running])
  return index
}
