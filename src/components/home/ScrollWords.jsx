import { useRef } from 'react'
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion'
import { motionSettings } from '../../config/motion'

const rows = ['Kurtas, dresses, overcoats, leather', 'Cotton, satin, wool, block print']

/** Two lines of large type that slide in opposite directions as you scroll. */
export default function ScrollWords() {
  const ref = useRef(null)
  const still = useReducedMotion() || !motionSettings.enabled
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] })
  const left = useTransform(scrollYProgress, [0, 1], ['4%', '-32%'])
  const right = useTransform(scrollYProgress, [0, 1], ['-32%', '4%'])

  return (
    <div ref={ref} aria-hidden="true" className="mt-24 overflow-hidden border-y border-line py-8 lg:mt-36 lg:py-12">
      {rows.map((words, i) => (
        <motion.p
          key={words}
          style={{ x: still ? 0 : i ? right : left }}
          className={`w-max font-serif text-[clamp(3.5rem,10vw,9.5rem)] leading-[1.05] tracking-[-0.02em] whitespace-nowrap ${i ? 'text-accent' : ''}`}
        >
          {words}
        </motion.p>
      ))}
    </div>
  )
}
