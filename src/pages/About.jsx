import Button from '../components/ui/Button'
import Image, { PlaceholderTag } from '../components/ui/Image'
import Reveal from '../components/ui/Reveal'
import Logo from '../components/ui/Logo'
import { usePageTitle } from '../hooks/usePageTitle'
import { photo } from '../utils/images'

export default function About() {
  usePageTitle('About')
  return (
    <>
      <div className="wrap pt-10 lg:pt-16">
        <h1 className="max-w-[12ch] text-display">Clothes you keep reaching for</h1>
        <PlaceholderTag className="-ml-2 mt-6 inline-block">Sample text on this page: replace with your own story</PlaceholderTag>
      </div>
      <div className="relative mt-10 aspect-[4/3] sm:aspect-[21/9] lg:mt-14">
        <Image {...photo('rail', { ratio: 0.44, y: 0.55, widths: [800, 1400, 2200] })} sizes="100vw" eager tag />
      </div>

      <div className="wrap grid gap-x-16 gap-y-10 pt-20 lg:grid-cols-[1fr_1.4fr] lg:pt-32">
        <h2 className="text-title">Fabric before fashion</h2>
        <Reveal className="grid max-w-2xl gap-6 text-lg text-ink/85">
          <p>3P makes clothing for men, women and children, and the accessories that go with it. Every piece begins on the cloth table. We feel the weight, see how it falls, and only then draw the shape.</p>
          <p>That is why the range is small and the lines are plain. A good kurta needs a collar that sits flat, a placket that stays straight, and a hem that hangs level. We would rather get those right than add another detail.</p>
        </Reveal>
      </div>

      <div className="wrap grid gap-3 pt-20 sm:grid-cols-[1.5fr_1fr] sm:gap-6 lg:pt-32">
        <Reveal className="relative aspect-[4/5] sm:aspect-auto"><Image {...photo('camelCoatFront', { widths: [600, 1000, 1400] })} sizes="(min-width: 640px) 55vw, 100vw" tag /></Reveal>
        <div className="grid gap-6">
          <div className="relative aspect-[4/5]"><Image {...photo('zipBag', { widths: [480, 900] })} sizes="(min-width: 640px) 36vw, 100vw" tag /></div>
          <div className="pb-2 sm:pt-4">
            <h2 className="text-heading">The seam is the signature</h2>
            <p className="mt-4 text-muted">Turn a garment inside out and you learn how it was made. We finish the inside as carefully as the outside, because you will know it is there.</p>
          </div>
        </div>
      </div>

      <section aria-label="Visit the shop" className="on-dark mt-24 -mb-24 bg-paper lg:mt-36 lg:-mb-36">
        <div className="wrap grid items-center gap-10 py-20 sm:grid-cols-[auto_1fr] sm:gap-16 lg:py-28">
        <Logo lazy className="w-full max-w-sm sm:w-[38vw]" />
        <div className="grid justify-items-start gap-7">
          <h2 className="max-w-[12ch] text-title">See what we’re making now</h2>
          <Button to="/shop">Shop everything</Button>
        </div>
        </div>
      </section>
    </>
  )
}
