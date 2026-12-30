import { AnimatePresence, motion } from 'framer-motion'
import { X } from 'lucide-react'
import { createPortal } from 'react-dom'
import { useDialog } from '../../hooks/useDialog'
import { IconButton } from './Button'

const ease = [0.22, 0.8, 0.24, 1]
const placements = {
  right: { wrap: 'justify-end', panel: 'h-full w-full max-w-md', from: { x: '100%' }, to: { x: 0 } },
  left: { wrap: 'justify-start', panel: 'h-full w-full max-w-sm', from: { x: '-100%' }, to: { x: 0 } },
  top: { wrap: 'items-start', panel: 'max-h-full w-full', from: { y: '-100%' }, to: { y: 0 } },
  center: { wrap: 'items-center justify-center p-4', panel: 'max-h-[90svh] w-full max-w-xl', from: { opacity: 0, y: 16 }, to: { opacity: 1, y: 0 } },
}

/** Base for the cart drawer, mobile menu, filter drawer, search and size guide. */
export default function Dialog({ open, onClose, title, placement = 'right', footer, hideHeader = false, children }) {
  return createPortal(
    <AnimatePresence>
      {open && <Panel {...{ onClose, title, placement, footer, hideHeader, children }} />}
    </AnimatePresence>,
    document.body,
  )
}

function Panel({ onClose, title, placement, footer, hideHeader, children }) {
  const ref = useDialog(true, onClose)
  const p = placements[placement]
  return (
    <div className={`fixed inset-0 z-50 flex ${p.wrap}`}>
      <motion.div
        aria-hidden="true"
        onClick={onClose}
        className="absolute inset-0 bg-black/55"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.25 }}
      />
      <motion.section
        ref={ref}
        role="dialog"
        aria-modal="true"
        aria-label={title}
        tabIndex={-1}
        className={`relative flex flex-col bg-card outline-none ${p.panel}`}
        initial={p.from}
        animate={p.to}
        exit={p.from}
        transition={{ duration: 0.38, ease }}
      >
        {!hideHeader && (
          <header className="flex items-center justify-between py-3 pr-3 pl-6">
            <h2 className="text-3xl">{title}</h2>
            <IconButton label={`Close ${title.toLowerCase()}`} onClick={onClose}>
              <X size={22} strokeWidth={1.5} />
            </IconButton>
          </header>
        )}
        <div className="min-h-0 flex-1 overflow-y-auto overscroll-contain">{children}</div>
        {footer && <footer className="border-t border-line p-6">{footer}</footer>}
      </motion.section>
    </div>
  )
}
