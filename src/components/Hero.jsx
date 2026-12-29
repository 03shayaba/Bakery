import { ArrowRight, Clock, Sparkles } from 'lucide-react'

export default function Hero() {
  return (
    <section id="top" className="relative overflow-hidden py-16 sm:py-24">
      <div className="mx-auto grid max-w-6xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-2 lg:px-8">
        <div>
          <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-amber-300/70 bg-amber-100/80 px-3.5 py-1 text-xs font-semibold text-amber-900">
            <Sparkles className="h-3.5 w-3.5" />
            Baked fresh every morning at 5:00 AM
          </div>

          <h1 className="font-[var(--font-display)] text-4xl font-bold tracking-tight text-stone-900 sm:text-5xl lg:text-6xl">
            Slow-fermented bread &amp; warm pastries, straight from our oven.
          </h1>

          <p className="mt-5 max-w-xl text-base leading-relaxed text-stone-600 sm:text-lg">
            A clean React + Tailwind CSS starter layout for your bakery. Edit{' '}
            <code className="rounded bg-amber-100 px-1.5 py-0.5 text-sm text-amber-900">
              src/data/menu.js
            </code>{' '}
            to swap items, filter categories, and test the live shopping cart.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-4">
            <a
              href="#menu"
              className="inline-flex items-center gap-2 rounded-full bg-amber-600 px-6 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-amber-700"
            >
              Browse Today&apos;s Menu
              <ArrowRight className="h-4 w-4" />
            </a>
            <a
              href="#visit"
              className="inline-flex items-center gap-2 rounded-full border border-stone-300 bg-white px-6 py-3 text-sm font-semibold text-stone-700 transition hover:border-amber-400 hover:text-amber-800"
            >
              <Clock className="h-4 w-4" />
              Open 7 AM – 6 PM
            </a>
          </div>
        </div>

        <div className="relative">
          <div className="grid grid-cols-2 gap-4">
            <div className="rounded-3xl bg-gradient-to-br from-amber-200 to-orange-100 p-6 shadow-sm">
              <span className="text-5xl">🥐</span>
              <p className="mt-4 font-[var(--font-display)] text-lg font-bold text-stone-900">
                Flaky Croissants
              </p>
              <p className="mt-1 text-sm text-stone-700">27 delicate butter layers</p>
            </div>
            <div className="mt-8 rounded-3xl bg-gradient-to-br from-stone-800 to-stone-900 p-6 text-amber-50 shadow-sm">
              <span className="text-5xl">🍞</span>
              <p className="mt-4 font-[var(--font-display)] text-lg font-bold">
                Wild Sourdough
              </p>
              <p className="mt-1 text-sm text-stone-300">24-hour cold ferment</p>
            </div>
            <div className="rounded-3xl bg-gradient-to-br from-rose-100 to-amber-100 p-6 shadow-sm">
              <span className="text-5xl">🍰</span>
              <p className="mt-4 font-[var(--font-display)] text-lg font-bold text-stone-900">
                Seasonal Cakes
              </p>
              <p className="mt-1 text-sm text-stone-700">Real fruit &amp; cream</p>
            </div>
            <div className="mt-8 rounded-3xl bg-gradient-to-br from-amber-100 to-yellow-50 p-6 shadow-sm ring-1 ring-amber-200">
              <span className="text-5xl">☕</span>
              <p className="mt-4 font-[var(--font-display)] text-lg font-bold text-stone-900">
                Craft Coffee
              </p>
              <p className="mt-1 text-sm text-stone-700">Small-batch roasted</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
