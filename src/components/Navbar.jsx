import { Croissant, ShoppingBag } from 'lucide-react'

export default function Navbar({ cartCount, onOpenCart }) {
  return (
    <header className="sticky top-0 z-30 border-b border-amber-200/70 bg-amber-50/85 backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
        <a href="#top" className="flex items-center gap-2.5">
          <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-amber-600 text-white shadow-sm">
            <Croissant className="h-5 w-5" />
          </span>
          <div>
            <p className="font-[var(--font-display)] text-lg font-bold leading-none text-stone-900">
              Golden Crumb
            </p>
            <p className="text-xs text-stone-500">Artisan Bakery</p>
          </div>
        </a>

        <nav className="hidden items-center gap-8 text-sm font-medium text-stone-600 md:flex">
          <a href="#menu" className="transition hover:text-amber-700">
            Menu
          </a>
          <a href="#about" className="transition hover:text-amber-700">
            Our Story
          </a>
          <a href="#visit" className="transition hover:text-amber-700">
            Visit Us
          </a>
        </nav>

        <button
          onClick={onOpenCart}
          className="inline-flex cursor-pointer items-center gap-2 rounded-full bg-stone-900 px-4 py-2 text-sm font-medium text-amber-50 shadow-sm transition hover:bg-amber-700"
        >
          <ShoppingBag className="h-4 w-4" />
          <span>Cart</span>
          {cartCount > 0 && (
            <span className="flex h-5 min-w-5 items-center justify-center rounded-full bg-amber-400 px-1.5 text-xs font-bold text-stone-900">
              {cartCount}
            </span>
          )}
        </button>
      </div>
    </header>
  )
}
