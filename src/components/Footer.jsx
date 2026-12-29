import { MapPin, Phone } from 'lucide-react'

export default function Footer() {
  return (
    <footer id="visit" className="border-t border-amber-200/70 bg-stone-900 text-stone-300">
      <div className="mx-auto grid max-w-6xl gap-8 px-4 py-12 sm:px-6 md:grid-cols-3 lg:px-8">
        <div>
          <p className="font-[var(--font-display)] text-xl font-bold text-amber-50">
            Golden Crumb
          </p>
          <p className="mt-2 text-sm text-stone-400">
            Small-batch sourdough, pastries, cakes, and specialty coffee made from scratch.
          </p>
        </div>

        <div className="space-y-2 text-sm">
          <p className="font-semibold text-amber-50">Visit Us</p>
          <p className="flex items-center gap-2 text-stone-400">
            <MapPin className="h-4 w-4 text-amber-400" />
            124 Baker Street, Old Town
          </p>
          <p className="flex items-center gap-2 text-stone-400">
            <Phone className="h-4 w-4 text-amber-400" />
            (555) 234-5678
          </p>
        </div>

        <div className="space-y-2 text-sm">
          <p className="font-semibold text-amber-50">Hours</p>
          <p className="text-stone-400">Mon – Fri: 7:00 AM – 6:00 PM</p>
          <p className="text-stone-400">Sat – Sun: 8:00 AM – 5:00 PM</p>
        </div>
      </div>

      <div className="border-t border-stone-800 py-4 text-center text-xs text-stone-500">
        © {new Date().getFullYear()} Golden Crumb Bakery — Built with React &amp; Tailwind CSS.
      </div>
    </footer>
  )
}
