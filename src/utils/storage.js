/** Storage can be full, blocked or hold old data, so every access is guarded. */
export function readStorage(key, fallback, store = 'localStorage') {
  try {
    const raw = window[store].getItem(key)
    return raw ? JSON.parse(raw) : fallback
  } catch {
    return fallback
  }
}

export function writeStorage(key, value, store = 'localStorage') {
  try {
    if (value === null) window[store].removeItem(key)
    else window[store].setItem(key, JSON.stringify(value))
  } catch {
    /* The site still works, it just will not remember. */
  }
}
