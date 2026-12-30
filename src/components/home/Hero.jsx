import { useRef, useState } from 'react'
import { AnimatePresence, motion, useMotionValueEvent, useReducedMotion, useScroll } from 'framer-motion'
import { Pause, Play } from 'lucide-react'
import { Link } from 'react-router-dom'
import { hero } from '../../config/hero'
import { ease, motionSettings } from '../../config/motion'
import { useRotation } from '../../hooks/useRotation'
import { photo } from '../../utils/images'
import Button, { IconButton } from '../ui/Button'
import { PlaceholderTag } from '../ui/Image'
import RotatingHeadline from './RotatingHeadline'

const slides = hero.slides.map(({ photo: name, x, y, zoom, ...slide }) => ({
  ...slide,
  image: name ? photo(name, { x, y, zoom, ratio: 1.1, widths: [600, 1000, 1500] }) : { src: slide.src, alt: slide.alt },
}))

const rise = (delay) => ({ initial: { opacity: 0, y: 24 }, animate: { opacity: 1, y: 0 }, transition: { duration: 0.8, ease, delay } })

/**
 * The section is taller than the screen and its content stays put while the
 * visitor scrolls through it. Each step uncovers the next photo from below.
 */
export default function Hero() {
  const ref = useRef(null)
  const [active, setActive] = useState(0)
  const still = useReducedMotion() || !motionSettings.enabled
  const [hovered, setHovered] = useState(false)
  const [paused, setPaused] = useState(false)
  const headline = useRotation(hero.headlines.length, hero.secondsPerHeadline, !still && !hovered && !paused)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end end'] })
  useMotionValueEvent(scrollYProgress, 'change', (p) => setActive(Math.min(slides.length - 1, Math.max(0, Math.floor(p * slides.length)))))

  const shown = still ? 0 : active
  const current = slides[shown]
  const steps = still ? 0 : (slides.length - 1) * hero.scrollPerPhoto

  return (
    <section ref={ref} className="relative [--bar:4rem] lg:[--bar:5rem]" style={{ height: `calc(100svh - var(--bar) + ${steps}svh)` }}>
      <div className="sticky top-[var(--bar)] flex h-[calc(100svh-var(--bar))] min-h-[30rem] items-end overflow-hidden md:items-center">
        <div className="absolute inset-0 md:left-[46%]">
          {slides.map(({ label, image }, i) => (
            <motion.div
              key={label}
              aria-hidden={i !== shown}
              initial={false}
              animate={{ clipPath: i <= shown ? 'inset(0% 0 0 0)' : 'inset(100% 0 0 0)' }}
              transition={{ duration: 0.9, ease }}
              className="absolute inset-0 overflow-hidden bg-card"
            >
              <motion.img
                {...image}
                sizes="(min-width: 768px) 54vw, 100vw"
                loading={i ? 'lazy' : 'eager'}
                fetchPriority={i ? undefined : 'high'}
                initial={i ? false : { scale: 1.14 }}
                animate={{ scale: i <= shown ? 1 : 1.14 }}
                transition={{ duration: 1.4, ease }}
                className="absolute inset-0 size-full object-cover"
              />
            </motion.div>
          ))}
          <PlaceholderTag className="absolute top-4 right-4 z-10" />
        </div>
        <div aria-hidden="true" className="absolute inset-0 bg-linear-to-t from-paper from-25% via-paper/85 via-48% to-transparent to-75% md:hidden" />

        <div className="wrap relative pb-24 md:pb-0">
          <RotatingHeadline headlines={hero.headlines} index={headline} onHover={setHovered} className="text-[clamp(3.1rem,7.4vw,7.5rem)] leading-[0.94] md:max-w-[44%]" />
          <motion.p {...rise(0.65)} className="mt-6 max-w-sm text-lg md:max-w-[min(24rem,40%)] lg:mt-8">{hero.text}</motion.p>
          <motion.div {...rise(0.8)} className="mt-7 flex items-center gap-2 lg:mt-10">
            <Button to="/shop" className="min-h-14 px-12 text-base">{hero.button}</Button>
            {!still && (
              <IconButton label={paused ? 'Play headlines' : 'Pause headlines'} onClick={() => setPaused(!paused)}>
                {paused ? <Play size={18} strokeWidth={1.5} /> : <Pause size={18} strokeWidth={1.5} />}
              </IconButton>
            )}
          </motion.div>
        </div>

        {/* What the photo shows, and one stitch for each photo */}
        <div className="absolute inset-x-0 bottom-0 flex h-16 items-center justify-between gap-6 px-[clamp(1.25rem,4.5vw,4.5rem)] md:left-[46%] md:bg-paper/90 md:px-7">
          <Link to={current.to} className="overflow-hidden font-serif text-2xl hover:text-accent-hover">
            <AnimatePresence mode="wait" initial={false}>
              <motion.span key={current.label} className="block" initial={{ y: '100%' }} animate={{ y: 0 }} exit={{ y: '-100%' }} transition={{ duration: 0.22, ease }}>
                {current.label}
              </motion.span>
            </AnimatePresence>
          </Link>
          {!still && (
            <div aria-hidden="true" className="flex gap-2">
              {slides.map(({ label }, i) => (
                <span key={label} className={`h-0.5 w-6 transition-colors duration-500 sm:w-8 ${i <= shown ? 'bg-stitch' : 'bg-line'}`} />
              ))}
            </div>
          )}
        </div>
      </div>
    </section>
  )
}
