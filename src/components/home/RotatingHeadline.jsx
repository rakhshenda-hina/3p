import { AnimatePresence, motion } from 'framer-motion'
import { ease } from '../../config/motion'

/**
 * Shows one headline at a time. Lines slide up and out, then the next slide in.
 * Letters lift and turn gold under the cursor (see .letter in index.css).
 * Screen readers get the first headline only, so they are not interrupted.
 */
export default function RotatingHeadline({ headlines, index, onHover, className = '' }) {
  const lines = headlines[index]
  return (
    <h1 className={className} onPointerEnter={(e) => e.pointerType === 'mouse' && onHover(true)} onPointerLeave={() => onHover(false)}>
      <span className="sr-only">{headlines[0].join(' ')}</span>
      <AnimatePresence mode="wait">
        <motion.span key={index} aria-hidden="true" className="block" initial="below" animate="shown" exit="above">
          {lines.map((line, i) => (
            <span key={line} className="-mt-[0.16em] -mb-[0.2em] block overflow-hidden pt-[0.16em] pb-[0.2em] whitespace-nowrap">
              <motion.span
                className="inline-block"
                variants={{
                  below: { y: '130%' },
                  shown: { y: 0, transition: { duration: 0.75, ease, delay: i * 0.09 } },
                  above: { y: '-130%', transition: { duration: 0.35, ease: 'easeIn', delay: i * 0.04 } },
                }}
              >
                {[...line].map((char, n) =>
                  char === ' ' ? ' ' : <span key={n} className="letter"><span>{char}</span></span>,
                )}
              </motion.span>
            </span>
          ))}
        </motion.span>
      </AnimatePresence>
    </h1>
  )
}
