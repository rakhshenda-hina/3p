import { motion } from 'framer-motion'
import { ease, motionSettings as m } from '../../config/motion'

const tags = { div: motion.div, li: motion.li, article: motion.article }

/** Fades and lifts its content the first time it scrolls into view. */
export default function Reveal({ as = 'div', index = 0, children, ...props }) {
  const Tag = tags[as]
  if (!m.enabled) return <Tag {...props}>{children}</Tag>
  return (
    <Tag
      initial={{ opacity: 0, y: m.distance }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{ duration: m.duration, ease, delay: index * m.stagger }}
      {...props}
    >
      {children}
    </Tag>
  )
}

/** A gold stitch that sews itself across the page. */
export function SewnLine({ className = '' }) {
  return (
    <motion.div aria-hidden="true" className={className} initial={m.enabled ? 'hidden' : false} whileInView="sewn" viewport={{ once: true }}>
      <motion.div
        className="stitch"
        variants={{ hidden: { clipPath: 'inset(0 100% 0 0)' }, sewn: { clipPath: 'inset(0 0% 0 0)' } }}
        transition={{ duration: 1.8, ease: 'easeInOut' }}
      />
    </motion.div>
  )
}
