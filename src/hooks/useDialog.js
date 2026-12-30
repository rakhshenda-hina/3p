import { useEffect, useRef } from 'react'

const FOCUSABLE = 'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex="0"]'
let openDialogs = 0

/** Focus trap, Escape to close, scroll lock and focus return. Attach the ref to the panel. */
export function useDialog(open, onClose) {
  const ref = useRef(null)
  const close = useRef(onClose)
  close.current = onClose

  useEffect(() => {
    if (!open) return
    const panel = ref.current
    const opener = document.activeElement
    openDialogs += 1
    const gap = window.innerWidth - document.documentElement.clientWidth
    document.body.style.overflow = 'hidden'
    if (gap) document.body.style.paddingRight = `${gap}px`
    ;(panel.querySelector('[data-autofocus]') ?? panel).focus({ preventScroll: true })

    const onKeyDown = (e) => {
      if (e.key === 'Escape') {
        e.stopPropagation()
        close.current()
      }
      if (e.key !== 'Tab') return
      const items = [...panel.querySelectorAll(FOCUSABLE)].filter((el) => el.offsetParent !== null)
      if (!items.length) return e.preventDefault()
      const first = items[0]
      const last = items[items.length - 1]
      if (e.shiftKey && (document.activeElement === first || document.activeElement === panel)) {
        e.preventDefault()
        last.focus()
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault()
        first.focus()
      }
    }
    panel.addEventListener('keydown', onKeyDown)

    return () => {
      panel.removeEventListener('keydown', onKeyDown)
      openDialogs -= 1
      if (!openDialogs) {
        document.body.style.overflow = ''
        document.body.style.paddingRight = ''
      }
      opener?.focus?.({ preventScroll: true })
    }
  }, [open])

  return ref
}
