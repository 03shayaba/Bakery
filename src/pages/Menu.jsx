import { AnimatePresence, motion } from 'framer-motion'
import { RotateCcw, Search, SlidersHorizontal, X } from 'lucide-react'
import { useEffect, useMemo, useState } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import ProductCard from '../components/products/ProductCard'
import QuickViewModal from '../components/products/QuickViewModal'
import { businessConfig } from '../config/businessConfig'
import { ALL_FLAVOURS, ALL_OCCASIONS_FILTER, PRODUCTS } from '../data/products'
import { useDocumentMeta } from '../hooks/useDocumentMeta'

const MENU_CATEGORIES = [
  'All',
  'Celebration Cakes',
  'Mini Cakes',
  'Cupcakes',
  'Brownies',
  'Muffins',
  'Chocolates',
]

const PAGE_SIZE = 12

export default function Menu() {
  useDocumentMeta(
    'Our Menu',
    'Browse 24 handcrafted eggless cakes, bento cakes, cupcakes, brownies, chocolates, muffins, cheesecakes, and tiramisu.',
  )

  const [searchParams, setSearchParams] = useSearchParams()
  const [search, setSearch] = useState(searchParams.get('q') || '')
  const [category, setCategory] = useState(searchParams.get('category') || 'All')
  const [flavour, setFlavour] = useState('All')
  const [occasion, setOccasion] = useState(searchParams.get('occasion') || 'All')
  const [maxPrice, setMaxPrice] = useState(3000)
  const [sortBy, setSortBy] = useState('featured')
  const [visibleCount, setVisibleCount] = useState(PAGE_SIZE)
  const [mobileFilterOpen, setMobileFilterOpen] = useState(false)
  const [quickViewProduct, setQuickViewProduct] = useState(null)

  useEffect(() => {
    setCategory(searchParams.get('category') || 'All')
    setOccasion(searchParams.get('occasion') || 'All')
    setSearch(searchParams.get('q') || '')
    setVisibleCount(PAGE_SIZE)
  }, [searchParams])

  const filteredProducts = useMemo(() => {
    const q = search.trim().toLowerCase()
    const list = PRODUCTS.filter((p) => {
      if (category !== 'All' && p.category !== category) return false
      if (flavour !== 'All' && p.flavour !== flavour) return false
      if (occasion !== 'All' && !p.occasion.includes(occasion)) return false
      if (p.price > maxPrice) return false
      if (
        q &&
        !(
          p.name.toLowerCase().includes(q) ||
          p.category.toLowerCase().includes(q) ||
          p.flavour.toLowerCase().includes(q) ||
          p.description.toLowerCase().includes(q)
        )
      ) {
        return false
      }
      return true
    })

    if (sortBy === 'price-asc') return [...list].sort((a, b) => a.price - b.price)
    if (sortBy === 'price-desc') return [...list].sort((a, b) => b.price - a.price)
    if (sortBy === 'name-asc') return [...list].sort((a, b) => a.name.localeCompare(b.name))
    return [...list].sort((a, b) => Number(b.isFeatured) - Number(a.isFeatured))
  }, [category, flavour, occasion, maxPrice, search, sortBy])

  const visibleProducts = filteredProducts.slice(0, visibleCount)

  const clearFilters = () => {
    setSearch('')
    setCategory('All')
    setFlavour('All')
    setOccasion('All')
    setMaxPrice(3000)
    setSortBy('featured')
    setSearchParams({})
    setVisibleCount(PAGE_SIZE)
  }

  const hasActiveFilters =
    category !== 'All' || flavour !== 'All' || occasion !== 'All' || maxPrice < 3000 || search.trim() !== ''

  const renderFilters = () => (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="font-serif text-xl font-semibold text-chocolate">Filters</h2>
        {hasActiveFilters && (
          <button
            onClick={clearFilters}
            className="inline-flex cursor-pointer items-center gap-1 text-xs font-medium text-burgundy hover:underline"
          >
            <RotateCcw className="h-3 w-3" />
            Clear all
          </button>
        )}
      </div>

      {/* Category */}
      <div>
        <p className="mb-2.5 text-xs font-semibold tracking-widest text-rose uppercase">Category</p>
        <div className="flex flex-col gap-1">
          {MENU_CATEGORIES.map((cat) => (
            <button
              key={cat}
              onClick={() => {
                setCategory(cat)
                setVisibleCount(PAGE_SIZE)
              }}
              className={`cursor-pointer rounded-lg px-3 py-1.5 text-left text-sm transition ${
                category === cat
                  ? 'bg-burgundy font-medium text-ivory'
                  : 'text-chocolate hover:bg-blush/50'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Flavour */}
      <div>
        <label className="mb-2 block text-xs font-semibold tracking-widest text-rose uppercase">
          Flavour
        </label>
        <select
          value={flavour}
          onChange={(e) => setFlavour(e.target.value)}
          className="w-full rounded-xl border border-blush bg-white px-3 py-2 text-sm text-chocolate focus:border-burgundy focus:outline-none"
        >
          <option value="All">All Flavours</option>
          {ALL_FLAVOURS.map((f) => (
            <option key={f} value={f}>
              {f}
            </option>
          ))}
        </select>
      </div>

      {/* Occasion */}
      <div>
        <label className="mb-2 block text-xs font-semibold tracking-widest text-rose uppercase">
          Occasion
        </label>
        <select
          value={occasion}
          onChange={(e) => setOccasion(e.target.value)}
          className="w-full rounded-xl border border-blush bg-white px-3 py-2 text-sm text-chocolate focus:border-burgundy focus:outline-none"
        >
          <option value="All">All Occasions</option>
          {ALL_OCCASIONS_FILTER.map((o) => (
            <option key={o} value={o}>
              {o}
            </option>
          ))}
        </select>
      </div>

      {/* Price Range */}
      <div>
        <div className="mb-2 flex items-center justify-between">
          <span className="text-xs font-semibold tracking-widest text-rose uppercase">Max Price</span>
          <span className="text-sm font-semibold text-burgundy">₹{maxPrice.toLocaleString('en-IN')}</span>
        </div>
        <input
          type="range"
          min="300"
          max="3000"
          step="100"
          value={maxPrice}
          onChange={(e) => setMaxPrice(Number(e.target.value))}
          className="w-full accent-burgundy"
        />
        <div className="mt-1 flex justify-between text-[11px] text-cocoa">
          <span>₹300</span>
          <span>₹3,000</span>
        </div>
      </div>

      <p className="rounded-xl border border-rose/25 bg-peach/50 p-3 text-[11px] leading-relaxed text-cocoa">
        {businessConfig.demoNotice}
      </p>
    </div>
  )

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8 lg:py-14">
      {/* Editorial Category Banner */}
      <div className="mb-10 rounded-3xl border border-blush bg-blush/35 px-6 py-10 sm:px-10">
        <nav className="mb-3 flex items-center gap-2 text-xs text-cocoa" aria-label="Breadcrumb">
          <Link to="/" className="hover:text-burgundy">Home</Link>
          <span>/</span>
          <span className="font-medium text-burgundy">{category === 'All' ? 'Our Menu' : category}</span>
        </nav>
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div>
            <h1 className="font-serif text-4xl font-semibold text-chocolate sm:text-5xl">
              {category === 'All' ? 'Our Eggless Menu' : category}
            </h1>
            <p className="mt-2 max-w-xl text-sm text-cocoa sm:text-base">
              Small-batch handcrafted bakes made to order in Mira Road. Every price shown is an indicative starting price in INR.
            </p>
          </div>
          <Link
            to="/custom-cakes"
            className="inline-flex w-fit items-center rounded-full border border-burgundy bg-ivory px-5 py-2.5 text-xs font-semibold text-burgundy transition hover:bg-burgundy hover:text-ivory"
          >
            Need a Custom Design? →
          </Link>
        </div>
      </div>

      {/* Controls Bar */}
      <div className="mb-8 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="relative flex-1 sm:max-w-md">
          <Search className="pointer-events-none absolute top-1/2 left-4 h-4 w-4 -translate-y-1/2 text-rose" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search cakes, flavours, brownies..."
            className="w-full rounded-full border border-blush bg-white py-2.5 pr-4 pl-11 text-sm text-chocolate placeholder:text-cocoa/60 focus:border-burgundy focus:outline-none"
          />
        </div>

        <div className="flex items-center gap-3">
          <button
            onClick={() => setMobileFilterOpen(true)}
            className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-blush bg-white px-4 py-2.5 text-sm font-medium text-chocolate lg:hidden"
          >
            <SlidersHorizontal className="h-4 w-4 text-burgundy" />
            Filters
          </button>

          <span className="hidden text-sm text-cocoa sm:inline">
            {filteredProducts.length} {filteredProducts.length === 1 ? 'treat' : 'treats'}
          </span>

          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
            aria-label="Sort products"
            className="rounded-full border border-blush bg-white px-4 py-2.5 text-sm text-chocolate focus:border-burgundy focus:outline-none"
          >
            <option value="featured">Sort: Featured</option>
            <option value="price-asc">Price: Low to High</option>
            <option value="price-desc">Price: High to Low</option>
            <option value="name-asc">Name: A to Z</option>
          </select>
        </div>
      </div>

      <div className="grid gap-10 lg:grid-cols-12">
        {/* Desktop Sidebar */}
        <aside className="hidden lg:col-span-3 lg:block">
          <div className="sticky top-28 rounded-2xl border border-blush bg-white/80 p-6 shadow-xs">
            {renderFilters()}
          </div>
        </aside>

        {/* Product Grid */}
        <div className="lg:col-span-9">
          {filteredProducts.length === 0 ? (
            <div className="rounded-3xl border border-dashed border-blush bg-white/70 px-6 py-16 text-center">
              <p className="font-serif text-3xl font-semibold text-chocolate">
                No bakes match those filters
              </p>
              <p className="mt-2 text-sm text-cocoa">
                Try broadening your price range or clearing a filter to explore the full menu.
              </p>
              <button
                onClick={clearFilters}
                className="mt-6 cursor-pointer rounded-full bg-burgundy px-6 py-2.5 text-sm font-medium text-ivory hover:bg-burgundy-dark"
              >
                Clear All Filters
              </button>
            </div>
          ) : (
            <>
              <div className="grid grid-cols-2 items-stretch gap-3 sm:grid-cols-3 sm:gap-5 xl:grid-cols-3 xl:gap-6">
                {visibleProducts.map((product) => (
                  <ProductCard
                    key={product.id}
                    product={product}
                    onQuickView={setQuickViewProduct}
                  />
                ))}
              </div>

              {visibleCount < filteredProducts.length && (
                <div className="mt-12 text-center">
                  <button
                    onClick={() => setVisibleCount((c) => c + PAGE_SIZE)}
                    className="cursor-pointer rounded-full border border-burgundy bg-white px-8 py-3 text-sm font-medium text-burgundy transition hover:bg-burgundy hover:text-ivory"
                  >
                    Load More ({filteredProducts.length - visibleCount} remaining)
                  </button>
                </div>
              )}
            </>
          )}
        </div>
      </div>

      {/* Mobile Bottom Filter Drawer */}
      <AnimatePresence>
        {mobileFilterOpen && (
          <div className="fixed inset-0 z-50 flex items-end lg:hidden">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setMobileFilterOpen(false)}
              className="absolute inset-0 bg-chocolate/50 backdrop-blur-xs"
            />
            <motion.div
              initial={{ y: '100%' }}
              animate={{ y: 0 }}
              exit={{ y: '100%' }}
              transition={{ type: 'spring', damping: 28, stiffness: 260 }}
              className="relative z-10 max-h-[85vh] w-full overflow-y-auto rounded-t-3xl bg-ivory p-6 shadow-2xl"
            >
              <div className="mb-4 flex justify-end">
                <button
                  onClick={() => setMobileFilterOpen(false)}
                  aria-label="Close filters"
                  className="cursor-pointer rounded-full p-2 text-chocolate hover:bg-blush/60"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>
              {renderFilters()}
              <button
                onClick={() => setMobileFilterOpen(false)}
                className="mt-6 w-full cursor-pointer rounded-full bg-burgundy py-3 text-sm font-medium text-ivory"
              >
                Show {filteredProducts.length} Results
              </button>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      <QuickViewModal product={quickViewProduct} onClose={() => setQuickViewProduct(null)} />
    </div>
  )
}
