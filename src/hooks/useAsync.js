import { useCallback, useEffect, useState } from 'react'

/** Runs an async function and reports { status: 'loading' | 'ready' | 'error', data, reload }. */
export function useAsync(fn, deps) {
  const [state, setState] = useState({ status: 'loading', data: null })
  const [attempt, setAttempt] = useState(0)

  useEffect(() => {
    let current = true
    setState({ status: 'loading', data: null })
    fn().then(
      (data) => current && setState({ status: 'ready', data }),
      () => current && setState({ status: 'error', data: null }),
    )
    return () => {
      current = false
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [...deps, attempt])

  const reload = useCallback(() => setAttempt((n) => n + 1), [])
  return { ...state, reload }
}
