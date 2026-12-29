import { ArrowRight, MessageCircle } from 'lucide-react'
import { Link } from 'react-router-dom'
import { HERO_FEATURE_IMAGES } from '../../data/categories'

export default function FinalCtaSection() {
  return (
    <section className="mx-auto max-w-7xl px-4 pb-16 sm:px-6 sm:pb-24 lg:px-8">
      <div className="relative overflow-hidden rounded-[2rem] border border-blush bg-chocolate">
        <img
          src={HERO_FEATURE_IMAGES.chocolate}
          alt="Chocolate truffle celebration cake"
          loading="lazy"
          className="absolute inset-0 h-full w-full object-cover opacity-40"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-chocolate/90 via-chocolate/75 to-burgundy/60" />

        <div className="relative z-10 flex flex-col items-start justify-between gap-7 px-6 py-12 sm:px-12 sm:py-20 lg:flex-row lg:items-center">
          <div className="max-w-xl">
            <p className="font-script text-2xl text-blush">Ready to celebrate?</p>
            <h2 className="mt-1 font-serif text-3xl font-semibold leading-tight text-ivory sm:text-5xl">
              Let&apos;s bake something <em className="italic text-blush">unforgettable.</em>
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-ivory/85 sm:text-base">
              Browse our eggless menu or send us your celebration date and dream design on WhatsApp.
            </p>
          </div>

          <div className="flex w-full flex-col gap-3 sm:w-auto sm:flex-row sm:flex-wrap sm:gap-3.5">
            <Link
              to="/menu"
              className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-ivory px-7 py-3.5 text-sm font-medium text-burgundy shadow-md transition hover:bg-blush sm:w-auto"
            >
              Browse Our Menu
              <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              to="/contact"
              className="inline-flex w-full items-center justify-center gap-2 rounded-full border border-ivory/50 bg-transparent px-7 py-3.5 text-sm font-medium text-ivory transition hover:bg-ivory/15 sm:w-auto"
            >
              <MessageCircle className="h-4 w-4" />
              WhatsApp Enquiry
            </Link>
          </div>
        </div>
      </div>
    </section>
  )
}
