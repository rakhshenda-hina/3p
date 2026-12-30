import { useEffect, useState } from 'react'
import { readStorage, writeStorage } from '../utils/storage'

/** useState that is saved in localStorage and kept in step across tabs. */
export function useStoredState(key, fallback, isValid = () => true) {
  const read = () => {
    const value = readStorage(key, fallback)
    return isValid(value) ? value : fallback
  }
  const [value, setValue] = useState(read)

  useEffect(() => writeStorage(key, value), [key, value])

  useEffect(() => {
    const onStorage = (e) => e.key === key && setValue(read())
    window.addEventListener('storage', onStorage)
    return () => window.removeEventListener('storage', onStorage)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [key])

  return [value, setValue]
}
