import { useEffect, useRef, useState } from 'react'
import { ChevronLeft, ChevronRight, ZoomIn, ZoomOut } from 'lucide-react'
import { useReducedMotion } from 'framer-motion'
import Image from '../ui/Image'
import { IconButton } from '../ui/Button'

/** Swipe on touch, thumbnails and buttons everywhere. Click or press Enter on an image to zoom. */
export default function ProductGallery({ images }) {
  const [index, setIndex] = useState(0)
  const scroller = useRef(null)
  const reduced = useReducedMotion()

  const goTo = (i) => {
    const el = scroller.current
    el.scrollTo({ left: i * el.clientWidth, behavior: reduced ? 'auto' : 'smooth' })
  }

  const onScroll = () => {
    const el = scroller.current
    setIndex(Math.round(el.scrollLeft / el.clientWidth))
  }

  if (!images.length) return <div className="relative aspect-[4/5]"><Image alt="Product" /></div>

  return (
    <div className="grid items-start gap-3 lg:grid-cols-[5.5rem_minmax(0,1fr)]">
      <div className="relative min-w-0 lg:order-2">
        <div ref={scroller} onScroll={onScroll} tabIndex={-1} className="no-scrollbar flex snap-x snap-mandatory overflow-x-auto">
          {images.map((image, i) => (
            <Slide key={image.src} image={image} active={i === index} eager={i === 0} />
          ))}
        </div>
        <div className="absolute bottom-0 left-0 flex bg-paper/85">
          <IconButton label="Previous image" disabled={index === 0} onClick={() => goTo(index - 1)} className="disabled:text-muted/50"><ChevronLeft size={20} strokeWidth={1.5} /></IconButton>
          <IconButton label="Next image" disabled={index === images.length - 1} onClick={() => goTo(index + 1)} className="disabled:text-muted/50"><ChevronRight size={20} strokeWidth={1.5} /></IconButton>
        </div>
      </div>

      <div className="flex gap-3 lg:order-1 lg:flex-col">
        {images.map((image, i) => (
          <button
            key={image.src}
            type="button"
            aria-label={`Show image ${i + 1} of ${images.length}`}
            aria-current={i === index}
            onClick={() => goTo(i)}
            className={`relative aspect-[4/5] w-20 overflow-hidden border transition-colors lg:w-full ${i === index ? 'border-accent' : 'border-transparent hover:border-muted'}`}
          >
            <Image {...image} sizes="90px" alt="" />
          </button>
        ))}
      </div>
    </div>
  )
}

function Slide({ image, active, eager }) {
  const [zoomed, setZoomed] = useState(false)
  const [origin, setOrigin] = useState('50% 30%')

  useEffect(() => {
    if (!active) setZoomed(false)
  }, [active])

  const follow = (e) => {
    const box = e.currentTarget.getBoundingClientRect()
    const pct = (value) => `${Math.min(100, Math.max(0, value * 100))}%`
    setOrigin(`${pct((e.clientX - box.left) / box.width)} ${pct((e.clientY - box.top) / box.height)}`)
  }

  return (
    <button
      type="button"
      tabIndex={active ? 0 : -1}
      aria-pressed={zoomed}
      aria-label={`${zoomed ? 'Zoom out of' : 'Zoom in on'} ${image.alt}`}
      onClick={(e) => {
        if (e.detail) follow(e) // detail is 0 for keyboard clicks
        setZoomed(!zoomed)
      }}
      onPointerMove={(e) => zoomed && follow(e)}
      onKeyDown={(e) => e.key === 'Escape' && setZoomed(false)}
      className={`relative aspect-[4/5] w-full shrink-0 snap-center overflow-hidden bg-card -outline-offset-2 ${zoomed ? 'cursor-zoom-out touch-none' : 'cursor-zoom-in'}`}
    >
      <span className="absolute inset-0 transition-transform duration-300 ease-out" style={{ transform: zoomed ? 'scale(2.2)' : 'none', transformOrigin: origin }}>
        <Image {...image} sizes="(min-width: 1024px) 50vw, 100vw" eager={eager} tag={!zoomed} />
      </span>
      <span aria-hidden="true" className="absolute right-0 bottom-0 grid size-11 place-items-center bg-paper/85">
        {zoomed ? <ZoomOut size={19} strokeWidth={1.5} /> : <ZoomIn size={19} strokeWidth={1.5} />}
      </span>
    </button>
  )
}
