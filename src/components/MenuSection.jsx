import { Plus } from 'lucide-react'
import { CATEGORIES, MENU_ITEMS } from '../data/menu'

export default function MenuSection({ activeCategory, onSelectCategory, onAddToCart }) {
  const filteredItems =
    activeCategory === 'All'
      ? MENU_ITEMS
      : MENU_ITEMS.filter((item) => item.category === activeCategory)

  return (
    <section id="menu" className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8">
      <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-sm font-semibold uppercase tracking-wider text-amber-700">
            Daily Bake
          </p>
          <h2 className="mt-1 font-[var(--font-display)] text-3xl font-bold text-stone-900 sm:text-4xl">
            Fresh from the Menu
          </h2>
        </div>

        {/* Category Filter Tabs */}
        <div className="flex flex-wrap gap-2">
          {CATEGORIES.map((category) => {
            const isActive = category === activeCategory
            return (
              <button
                key={category}
                onClick={() => onSelectCategory(category)}
                className={`cursor-pointer rounded-full px-4 py-2 text-sm font-medium transition ${
                  isActive
                    ? 'bg-stone-900 text-amber-50 shadow-sm'
                    : 'bg-white text-stone-600 ring-1 ring-stone-200 hover:ring-amber-400'
                }`}
              >
                {category}
              </button>
            )
          })}
        </div>
      </div>

      {/* Responsive Menu Grid */}
      <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {filteredItems.map((item) => (
          <article
            key={item.id}
            className="flex flex-col overflow-hidden rounded-2xl bg-white shadow-sm ring-1 ring-stone-200/80 transition hover:-translate-y-0.5 hover:shadow-md"
          >
            <div
              className={`relative flex h-36 items-center justify-center bg-gradient-to-br ${item.accent}`}
            >
              <span className="text-6xl drop-shadow-sm">{item.emoji}</span>
              {item.badge && (
                <span className="absolute top-3 left-3 rounded-full bg-white/90 px-2.5 py-0.5 text-xs font-semibold text-amber-900 shadow-xs">
                  {item.badge}
                </span>
              )}
            </div>

            <div className="flex flex-1 flex-col p-5">
              <div className="flex items-start justify-between gap-2">
                <h3 className="font-[var(--font-display)] text-lg font-bold text-stone-900">
                  {item.name}
                </h3>
                <span className="shrink-0 font-semibold text-amber-800">
                  ${item.price.toFixed(2)}
                </span>
              </div>

              <p className="mt-2 flex-1 text-sm leading-relaxed text-stone-600">
                {item.description}
              </p>

              <button
                onClick={() => onAddToCart(item)}
                className="mt-5 inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-xl bg-amber-100 px-4 py-2.5 text-sm font-semibold text-amber-950 transition hover:bg-amber-600 hover:text-white"
              >
                <Plus className="h-4 w-4" />
                Add to Cart
              </button>
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}
