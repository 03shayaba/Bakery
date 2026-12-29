import { ArrowRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import { businessConfig } from '../../config/businessConfig'
import { HERO_FEATURE_IMAGES } from '../../data/categories'
import { WhiskIllustration } from '../common/BakeryIllustrations'

export default function MeetBakerSection() {
  return (
    <section className="border-y border-blush/70 bg-peach/45 py-16 sm:py-22">
      <div className="mx-auto grid max-w-6xl items-center gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
        {/* Polaroid Baking Process Image (no fabricated owner portrait) */}
        <div className="lg:col-span-5">
          <div className="mx-auto max-w-sm -rotate-2 rounded-sm bg-white p-3.5 pb-10 shadow-lg ring-1 ring-chocolate/10 transition hover:rotate-0">
            <div className="aspect-[4/5] overflow-hidden bg-peach/40">
              <img
                src={HERO_FEATURE_IMAGES.redVelvet}
                alt="Freshly baked eggless red velvet slice prepared by hand"
                loading="lazy"
                className="h-full w-full object-cover"
              />
            </div>
            <p className="mt-3 text-center font-script text-2xl text-burgundy">
              Baked with patience &amp; love
            </p>
          </div>
        </div>

        {/* Copy */}
        <div className="lg:col-span-7">
          <div className="flex items-center gap-3">
            <WhiskIllustration className="h-11 w-11 text-burgundy" />
            <span className="text-xs font-semibold tracking-[0.16em] text-rose uppercase">
              Meet the Baker
            </span>
          </div>

          <h2 className="mt-3 font-serif text-3xl font-semibold text-chocolate sm:text-4xl lg:text-5xl">
            From a warm home kitchen in <em className="italic text-burgundy">Mira Road</em>
          </h2>

          <p className="mt-5 text-base leading-relaxed text-cocoa">
            Hi, I&apos;m <strong className="text-chocolate">{businessConfig.ownerName}</strong>,
            the baker behind <strong className="text-chocolate">{businessConfig.brandName}</strong>.
            Every cake, brownie, cupcake, and dessert jar is baked fresh to order in small batches
            — focusing on soft eggless sponges, thoughtful details, and celebrations that feel
            genuinely personal.
          </p>

          <p className="mt-3 text-sm leading-relaxed text-cocoa">
            Because each bake is handcrafted rather than mass-produced, we take time to listen to
            your flavours, colours, and message ideas before whisking a single batter.
          </p>

          <Link
            to="/about"
            className="mt-7 inline-flex items-center gap-2 rounded-full border border-burgundy bg-ivory px-6 py-3 text-sm font-medium text-burgundy transition hover:bg-burgundy hover:text-ivory"
          >
            Read Our Story
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </section>
  )
}
