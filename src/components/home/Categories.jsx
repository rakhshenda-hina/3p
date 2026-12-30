import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { categories } from '../../data/categories'
import { ease, motionSettings } from '../../config/motion'
import { useSwapOnScroll } from '../../hooks/useSwapOnScroll'
import Image from '../ui/Image'

// An uneven row, like bolts of cloth of different widths.
const layout = {
  men: 'col-span-2 aspect-[5/6] sm:aspect-[4/3] lg:col-span-5 lg:aspect-auto',
  women: 'col-span-2 aspect-[5/6] sm:aspect-[4/3] lg:col-span-3 lg:aspect-auto',
  kids: 'aspect-[3/4] lg:col-span-2 lg:aspect-auto',
  accessories: 'aspect-[3/4] lg:col-span-2 lg:aspect-auto',
}

// Each picture is uncovered from top to bottom, like cloth being unrolled.
const unroll = {
  hidden: { clipPath: 'inset(0 0 100% 0)' },
  show: (i) => ({ clipPath: 'inset(0 0 0% 0)', transition: { duration: 1.1, ease, delay: i * 0.12 } }),
}

export default function Categories() {
  return (
    <section aria-labelledby="categories" className="pt-24 lg:pt-36">
      <h2 id="categories" className="sr-only">Categories</h2>
      <ul className="grid grid-cols-2 gap-1.5 lg:h-[44rem] lg:grid-cols-12">
        {categories.map(({ id, name, image, second, line }, i) => (
          <motion.li key={id} className={layout[id]} initial={motionSettings.enabled ? 'hidden' : false} whileInView="show" viewport={{ once: true, amount: 0.15 }}>
            <motion.div variants={unroll} custom={i} className="size-full">
              <Link to={`/shop?category=${id}`} className="on-dark group relative block size-full overflow-hidden bg-card -outline-offset-4">
              <Photos images={[image, second]} sizes={id === 'men' || id === 'women' ? '(min-width: 1024px) 42vw, 100vw' : '(min-width: 1024px) 17vw, 50vw'} />
              <span aria-hidden="true" className="absolute inset-0 bg-linear-to-t from-paper/95 via-paper/10 via-55% to-transparent" />
              <span className="absolute inset-x-0 bottom-0 p-4 sm:p-6 lg:p-7">
                <span className={`block font-serif font-medium leading-none tracking-[-0.015em] transition-colors group-hover:text-accent-hover ${id === 'men' || id === 'women' ? 'text-title' : 'text-[1.7rem] sm:text-4xl lg:text-[2rem] xl:text-4xl'}`}>{name}</span>
                <span className="mt-2 block text-sm text-ink/85">{line}</span>
              </span>
            </Link>
            </motion.div>
          </motion.li>
        ))}
      </ul>
    </section>
  )
}

/** Two photos in one place: they swap as the tile passes mid-screen, and on hover. */
function Photos({ images: [first, second], sizes }) {
  const [area, swapped] = useSwapOnScroll()
  return (
    <span ref={area} className="absolute inset-0 transition-transform duration-700 ease-cloth group-hover:scale-[1.06]">
      <Image {...first} sizes={sizes} tag />
      <span aria-hidden="true" className={`absolute inset-0 transition-opacity duration-700 ${swapped ? 'opacity-100 [@media(hover:hover)]:group-hover:opacity-0' : 'opacity-0 [@media(hover:hover)]:group-hover:opacity-100'}`}>
        <Image {...second} alt="" sizes={sizes} />
      </span>
    </span>
  )
}
