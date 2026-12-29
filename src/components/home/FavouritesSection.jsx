import { ArrowRight } from 'lucide-react'
import { useState } from 'react'
import { Link } from 'react-router-dom'
import { PRODUCTS } from '../../data/products'
import ProductCard from '../products/ProductCard'
import QuickViewModal from '../products/QuickViewModal'

export default function FavouritesSection() {
  const [quickViewProduct, setQuickViewProduct] = useState(null)
  const featured = PRODUCTS.filter((p) => p.isFeatured).slice(0, 8)

  return (
    <section className="border-y border-blush/60 bg-white/50 py-16 sm:py-22">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-10 flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="text-xs font-semibold tracking-[0.16em] text-rose uppercase">
              Signature Collection
            </p>
            <h2 className="mt-1.5 font-serif text-3xl font-semibold text-chocolate sm:text-4xl lg:text-5xl">
              Love at <em className="italic text-burgundy">first bite</em>
            </h2>
          </div>
          <Link
            to="/menu"
            className="inline-flex items-center gap-1.5 border-b border-burgundy pb-0.5 text-sm font-medium text-burgundy transition hover:gap-2.5"
          >
            View All {PRODUCTS.length} Creations
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="grid grid-cols-2 items-stretch gap-3 sm:gap-5 md:grid-cols-3 lg:grid-cols-4 lg:gap-6">
          {featured.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              onQuickView={setQuickViewProduct}
            />
          ))}
        </div>
      </div>

      <QuickViewModal product={quickViewProduct} onClose={() => setQuickViewProduct(null)} />
    </section>
  )
}
