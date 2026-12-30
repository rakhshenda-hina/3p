import { TextLink } from '../ui/Button'
import { photo } from '../../utils/images'
import Reveal from '../ui/Reveal'
import Image, { PlaceholderTag } from '../ui/Image'

export default function BrandStory() {
  return (
    <section aria-labelledby="story" className="mt-24 bg-card lg:mt-36">
      <div className="mx-auto grid max-w-[100rem] lg:grid-cols-[1.1fr_1fr]">
        <div className="relative aspect-[4/3] lg:order-2 lg:aspect-auto lg:min-h-[46rem]">
          <Image {...photo('knits', { ratio: 1.1, widths: [600, 1000, 1500] })} sizes="(min-width: 1024px) 48vw, 100vw" tag />
        </div>
        <Reveal className="flex flex-col items-start justify-center gap-6 px-[clamp(1.25rem,4.5vw,4.5rem)] py-16 lg:py-28">
          <h2 id="story" className="max-w-[13ch] text-title">We start with the cloth, then decide what it should be</h2>
          <p className="max-w-lg text-lg text-ink/85">
            A heavy twill wants to be a coat. A soft linen wants to be a kurta. We choose the fabric first, keep the shapes simple, and spend the time on seams, collars and hems, where clothes are won or lost.
          </p>
          <PlaceholderTag className="-ml-2">Sample text: replace with your own story</PlaceholderTag>
          <TextLink to="/about">About 3P</TextLink>
        </Reveal>
      </div>
    </section>
  )
}
