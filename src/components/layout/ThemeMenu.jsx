import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Palette } from 'lucide-react'
import { themes } from '../../config/themes'
import { useTheme } from '../../context/ThemeContext'
import { IconButton } from '../ui/Button'

export default function ThemeMenu() {
  const { theme, setTheme } = useTheme()
  const [open, setOpen] = useState(false)
  const root = useRef(null)

  useEffect(() => {
    if (!open) return
    const onPointer = (e) => !root.current?.contains(e.target) && setOpen(false)
    const onKey = (e) => {
      if (e.key !== 'Escape') return
      setOpen(false)
      root.current?.querySelector('button')?.focus()
    }
    document.addEventListener('pointerdown', onPointer)
    document.addEventListener('keydown', onKey)
    return () => {
      document.removeEventListener('pointerdown', onPointer)
      document.removeEventListener('keydown', onKey)
    }
  }, [open])

  const choose = (e, id) => {
    const box = e.currentTarget.getBoundingClientRect()
    setTheme(id, { x: box.left + 28, y: box.top + box.height / 2 })
  }

  return (
    <div ref={root} className="relative" onBlur={(e) => e.relatedTarget && !e.currentTarget.contains(e.relatedTarget) && setOpen(false)}>
      <IconButton label="Change colours" aria-expanded={open} onClick={() => setOpen(!open)}>
        <Palette size={21} strokeWidth={1.5} />
      </IconButton>
      <AnimatePresence>
        {open && (
          <motion.div
            role="group"
            aria-label="Colour theme"
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2 }}
            className="absolute top-full right-0 z-50 mt-2 w-44 border border-line bg-card py-1.5 max-sm:-right-24"
          >
            {themes.map(({ id, name }) => (
              <button
                key={id}
                type="button"
                aria-pressed={theme === id}
                onClick={(e) => choose(e, id)}
                className="flex min-h-11 w-full items-center gap-3 px-4 text-left text-sm -outline-offset-4 transition-colors hover:text-accent-hover aria-pressed:text-accent"
              >
                {/* Each dot reads its colours from its own theme. */}
                <span data-theme={id} aria-hidden="true" className="grid size-6 place-items-center rounded-full border border-gold bg-paper">
                  <span className="size-2 rounded-full bg-accent" />
                </span>
                {name}
              </button>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
