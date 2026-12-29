import { AnimatePresence, motion } from 'framer-motion'
import { ArrowRight, ChevronLeft, ChevronRight } from 'lucide-react'
import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { HERO_FEATURE_IMAGES } from '../../data/categories'
import { SparkleDoodle, TwinCherries } from '../common/BakeryIllustrations'

const SLIDES = [
  {
    id: 'celebration',
    label: 'Handcrafted in Mira Road',
    headingPrefix: "Life's sweetest",
    headingItalic: 'moments',
    headingMiddle: 'deserve',
    headingSuffix: 'something special.',
    description:
      'From little cravings to big celebrations, discover freshly baked eggless treats made with love.',
    image: HERO_FEATURE_IMAGES.vintage,
    imageAlt: 'Vintage blush pink buttercream celebration cake with fresh cherries on a pedestal stand',
    bgClass: 'bg-blush/55',
    badgeText: '100% Eggless · Small Batch',
    caption: 'Vintage Cherry Piping',
  },
  {
    id: 'chocolate',
    label: 'Rich Cocoa & Ganache',
    headingPrefix: 'Crafted for true',
    headingItalic: 'chocolate',
    headingMiddle: 'lovers,',
    headingSuffix: 'layered with silk.',
    description:
      'Velvety dark truffle drip cakes, fudgy brownies, and ribboned bonbon boxes baked fresh on pre-order.',
    image: HERO_FEATURE_IMAGES.chocolate,
    imageAlt: 'Decadent dark chocolate truffle drip cake garnished with raspberries and gold leaf',
    bgClass: 'bg-peach/80',
    badgeText: 'Couverture Ganache',
    caption: 'Belgian Chocolate Drip',
  },
  {
    id: 'bento',
    label: 'Petite & Gift-Ready',
    headingPrefix: 'Little boxes of',
    headingItalic: 'warm joy',
    headingMiddle: 'for every',
    headingSuffix: 'sweet surprise.',
    description:
      'Minimalist Korean-style bento mini cakes and buttercream cupcakes tied up for birthdays and just-because days.',
    image: HERO_FEATURE_IMAGES.bentoCupcakes,
    imageAlt: 'Pastel blush bento mini cake beside piped eggless cupcakes in a gift box',
    bgClass: 'bg-pistachio/55',
    badgeText: 'Custom Messages Welcome',
    caption: 'Bento & Cupcake Box',
  },
]

export default function HeroSection() {
  const [index, setIndex] = useState(0)
  const slide = SLIDES[index]

  useEffect(() => {
    const timer = setInterval(() => {
      setIndex((prev) => (prev + 1) % SLIDES.length)
    }, 6500)
    return () => clearInterval(timer)
  }, [])

  const prev = () => setIndex((i) => (i - 1 + SLIDES.length) % SLIDES.length)
  const next = () => setIndex((i) => (i + 1) % SLIDES.length)

  return (
    <section
      className={`relative overflow-hidden transition-colors duration-700 ${slide.bgClass}`}
      aria-label="Featured bakery showcase"
    >
      {/* Subtle decorative flourishes */}
      <SparkleDoodle className="pointer-events-none absolute top-10 left-8 h-6 w-6 text-rose/60" />
      <SparkleDoodle className="pointer-events-none absolute bottom-16 left-1/3 hidden h-5 w-5 text-burgundy/30 lg:block" />

      <div className="mx-auto grid max-w-7xl items-center gap-8 px-4 py-10 sm:gap-10 sm:px-6 sm:py-16 lg:grid-cols-12 lg:gap-8 lg:px-8 lg:py-20">
        {/* Left Copy */}
        <div className="relative z-10 lg:col-span-6">
          <AnimatePresence mode="wait">
            <motion.div
              key={slide.id}
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.45, ease: 'easeOut' }}
            >
              <span className="inline-flex items-center gap-2 rounded-full border border-burgundy/20 bg-ivory/85 px-3.5 py-1 text-[10px] font-semibold tracking-[0.14em] text-burgundy uppercase sm:text-[11px]">
                <span className="h-1.5 w-1.5 rounded-full bg-rose" />
                {slide.label}
              </span>

              <h1 className="mt-4 font-serif text-[34px] font-semibold leading-[1.08] tracking-tight text-chocolate sm:mt-5 sm:text-5xl lg:text-[62px]">
                {slide.headingPrefix}{' '}
                <em className="font-normal italic text-burgundy">{slide.headingItalic}</em>{' '}
                {slide.headingMiddle} <br className="hidden sm:block" />
                {slide.headingSuffix}
              </h1>

              <p className="mt-4 max-w-lg text-sm leading-relaxed text-cocoa sm:mt-5 sm:text-lg">
                {slide.description}
              </p>

              <div className="mt-6 flex flex-col gap-3 sm:mt-8 sm:flex-row sm:flex-wrap sm:items-center sm:gap-3.5">
                <Link
                  to="/menu"
                  className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-burgundy px-7 py-3.5 text-sm font-medium text-ivory shadow-sm transition hover:bg-burgundy-dark sm:w-auto"
                >
                  Explore Our Menu
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <Link
                  to="/custom-cakes"
                  className="inline-flex w-full items-center justify-center gap-2 rounded-full border border-burgundy/35 bg-ivory/85 px-7 py-3.5 text-sm font-medium text-burgundy transition hover:border-burgundy hover:bg-white sm:w-auto"
                >
                  Design Your Cake
                </Link>
              </div>
            </motion.div>
          </AnimatePresence>

          {/* Manual Slider Controls */}
          <div className="mt-8 flex items-center justify-between gap-4 sm:mt-10 sm:justify-start">
            <div className="flex items-center gap-2">
              <button
                onClick={prev}
                aria-label="Previous slide"
                className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-burgundy/25 bg-ivory/80 text-burgundy transition hover:bg-burgundy hover:text-ivory"
              >
                <ChevronLeft className="h-4 w-4" />
              </button>
              <button
                onClick={next}
                aria-label="Next slide"
                className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-burgundy/25 bg-ivory/80 text-burgundy transition hover:bg-burgundy hover:text-ivory"
              >
                <ChevronRight className="h-4 w-4" />
              </button>
            </div>
            <div className="flex items-center gap-2">
              {SLIDES.map((s, idx) => (
                <button
                  key={s.id}
                  onClick={() => setIndex(idx)}
                  aria-label={`Go to slide ${idx + 1}: ${s.caption}`}
                  className={`h-2 cursor-pointer rounded-full transition-all duration-300 ${
                    idx === index ? 'w-8 bg-burgundy' : 'w-2 bg-burgundy/30 hover:bg-burgundy/60'
                  }`}
                />
              ))}
            </div>
            <span className="hidden text-xs font-medium tracking-wider text-cocoa uppercase sm:inline">
              0{index + 1} / 0{SLIDES.length}
            </span>
          </div>
        </div>

        {/* Right Editorial Arch Image */}
        <div className="relative flex justify-center lg:col-span-6 lg:justify-end">
          <div className="relative w-full max-w-md sm:max-w-lg">
            {/* Decorative offset arch border */}
            <div
              className="arch-frame pointer-events-none absolute -top-2 -right-2 bottom-2 left-2 border border-burgundy/25 sm:-top-3 sm:-right-3 sm:bottom-3 sm:left-3"
              aria-hidden="true"
            />

            <AnimatePresence mode="wait">
              <motion.div
                key={slide.id}
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 1.02 }}
                transition={{ duration: 0.55, ease: 'easeOut' }}
                className="arch-frame relative aspect-[4/5] w-full overflow-hidden border-4 border-ivory bg-white shadow-xl"
              >
                <img
                  src={slide.image}
                  alt={slide.imageAlt}
                  className="h-full w-full object-cover"
                />
              </motion.div>
            </AnimatePresence>

            {/* Floating Ribbon Tag */}
            <motion.div
              animate={{ y: [0, -6, 0] }}
              transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut' }}
              className="absolute bottom-4 left-2 flex items-center gap-2.5 rounded-2xl border border-blush bg-ivory/95 px-3 py-2 shadow-lg backdrop-blur-xs sm:bottom-6 sm:gap-3 sm:px-4 sm:py-3 lg:-left-8"
            >
              <TwinCherries className="h-8 w-8 shrink-0 sm:h-9 sm:w-9" />
              <div>
                <p className="font-script text-base leading-none text-burgundy sm:text-lg">{slide.badgeText}</p>
                <p className="mt-0.5 text-[11px] font-medium text-chocolate sm:text-xs">{slide.caption}</p>
              </div>
            </motion.div>

            <SparkleDoodle className="pointer-events-none absolute -top-4 right-4 h-7 w-7 text-burgundy/70 sm:-top-5 sm:right-6 sm:h-8 sm:w-8" />
          </div>
        </div>
      </div>
    </section>
  )
}
