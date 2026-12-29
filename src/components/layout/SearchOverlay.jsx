import { AnimatePresence, motion } from 'framer-motion'
import { ArrowRight, Clock, Search, X } from 'lucide-react'
import { useEffect, useMemo, useRef, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { CATEGORIES } from '../../data/categories'
import { PRODUCTS } from '../../data/products'
import { formatINR } from '../../utils/whatsapp'

const RECENT_KEY = 'sk_home_bakers_recent_searches'
const POPULAR_SEARCHES = ['Red Velvet', 'Bento Cake', 'Brownies', 'Tiramisu', 'Chocolate Truffle', 'Cheesecake']

export default function SearchOverlay({ isOpen, onClose }) {
  const [query, setQuery] = useState('')
  const [recent, setRecent] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem(RECENT_KEY) || '[]')
    } catch {
      return []
    }
  })
  const inputRef = useRef(null)
  const navigate = useNavigate()

  useEffect(() => {
    if (isOpen) {
      setTimeout(() => inputRef.current?.focus(), 60)
      document.body.style.overflow = 'hidden'
    } else {
      document.body.style.overflow = ''
    }
    return () => {
      document.body.style.overflow = ''
    }
  }, [isOpen])

  useEffect(() => {
    const handleKey = (e) => {
      if (e.key === 'Escape' && isOpen) onClose()
    }
    window.addEventListener('keydown', handleKey)
    return () => window.removeEventListener('keydown', handleKey)
  }, [isOpen, onClose])

  const saveRecent = (term) => {
    const trimmed = term.trim()
    if (!trimmed) return
    const next = [trimmed, ...recent.filter((t) => t.toLowerCase() !== trimmed.toLowerCase())].slice(0, 5)
    setRecent(next)
    try {
      localStorage.setItem(RECENT_KEY, JSON.stringify(next))
    } catch {
      // ignore
    }
  }

  const results = useMemo(() => {
    const q = query.trim().toLowerCase()
    if (!q) return []
    return PRODUCTS.filter(
      (p) =>
        p.name.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q) ||
        p.flavour.toLowerCase().includes(q) ||
        p.description.toLowerCase().includes(q) ||
        p.occasion.some((o) => o.toLowerCase().includes(q)),
    )
  }, [query])

  const goToProduct = (product) => {
    saveRecent(query || product.name)
    onClose()
    navigate(`/product/${product.slug}`)
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!query.trim()) return
    saveRecent(query)
    onClose()
    navigate(`/menu?q=${encodeURIComponent(query.trim())}`)
  }

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 flex flex-col bg-ivory/98 backdrop-blur-md"
          role="dialog"
          aria-modal="true"
          aria-label="Search menu"
        >
          <div className="mx-auto flex w-full max-w-4xl items-center justify-between px-4 pt-6 sm:px-6">
            <span className="font-script text-2xl text-burgundy">Find your craving</span>
            <button
              onClick={onClose}
              aria-label="Close search"
              className="cursor-pointer rounded-full border border-blush bg-white p-2.5 text-chocolate transition hover:bg-blush/50 hover:text-burgundy"
            >
              <X className="h-5 w-5" />
            </button>
          </div>

          <div className="mx-auto w-full max-w-4xl flex-1 overflow-y-auto px-4 py-6 sm:px-6">
            <form onSubmit={handleSubmit} className="relative">
              <Search className="pointer-events-none absolute top-1/2 left-5 h-5 w-5 -translate-y-1/2 text-rose" />
              <input
                ref={inputRef}
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search cakes, cupcakes, flavours, occasions..."
                className="w-full rounded-full border-2 border-blush bg-white py-4 pr-28 pl-14 text-base text-chocolate placeholder:text-cocoa/60 focus:border-burgundy focus:outline-none sm:text-lg"
              />
              {query && (
                <button
                  type="button"
                  onClick={() => setQuery('')}
                  className="absolute top-1/2 right-16 -translate-y-1/2 cursor-pointer text-xs font-medium text-cocoa hover:text-burgundy"
                >
                  Clear
                </button>
              )}
              <button
                type="submit"
                aria-label="Submit search"
                className="absolute top-1/2 right-2.5 -translate-y-1/2 cursor-pointer rounded-full bg-burgundy p-2.5 text-white transition hover:bg-burgundy-dark"
              >
                <ArrowRight className="h-4 w-4" />
              </button>
            </form>

            {/* No query: Popular + Recent + Categories */}
            {!query.trim() ? (
              <div className="mt-10 space-y-8">
                {recent.length > 0 && (
                  <div>
                    <p className="mb-3 flex items-center gap-1.5 text-xs font-semibold tracking-widest text-rose uppercase">
                      <Clock className="h-3.5 w-3.5" />
                      Recent Searches
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {recent.map((term) => (
                        <button
                          key={term}
                          onClick={() => setQuery(term)}
                          className="cursor-pointer rounded-full border border-blush bg-white px-4 py-1.5 text-sm text-chocolate transition hover:border-burgundy hover:text-burgundy"
                        >
                          {term}
                        </button>
                      ))}
                    </div>
                  </div>
                )}

                <div>
                  <p className="mb-3 text-xs font-semibold tracking-widest text-rose uppercase">
                    Popular Searches
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {POPULAR_SEARCHES.map((term) => (
                      <button
                        key={term}
                        onClick={() => setQuery(term)}
                        className="cursor-pointer rounded-full bg-peach/80 px-4 py-1.5 text-sm font-medium text-chocolate transition hover:bg-blush hover:text-burgundy"
                      >
                        {term}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <p className="mb-3 text-xs font-semibold tracking-widest text-rose uppercase">
                    Browse Categories
                  </p>
                  <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
                    {CATEGORIES.slice(0, 4).map((cat) => (
                      <button
                        key={cat.id}
                        onClick={() => {
                          onClose()
                          navigate(`/menu?category=${encodeURIComponent(cat.slug)}`)
                        }}
                        className="group flex cursor-pointer items-center gap-3 rounded-xl border border-blush bg-white p-2 text-left transition hover:border-burgundy"
                      >
                        <img
                          src={cat.image}
                          alt={cat.name}
                          className="h-12 w-12 rounded-lg object-cover"
                        />
                        <span className="font-serif text-sm font-semibold text-chocolate group-hover:text-burgundy">
                          {cat.shortName}
                        </span>
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            ) : (
              <div className="mt-8">
                <p className="mb-4 text-sm text-cocoa">
                  Showing <span className="font-semibold text-burgundy">{results.length}</span>{' '}
                  {results.length === 1 ? 'result' : 'results'} for &ldquo;{query}&rdquo;
                </p>

                {results.length === 0 ? (
                  <div className="rounded-2xl border border-dashed border-blush bg-white/70 p-10 text-center">
                    <p className="font-serif text-2xl font-semibold text-chocolate">
                      No treats found
                    </p>
                    <p className="mt-2 text-sm text-cocoa">
                      Try searching for &ldquo;Chocolate&rdquo;, &ldquo;Bento&rdquo;, or request a custom bake.
                    </p>
                    <button
                      onClick={() => {
                        onClose()
                        navigate('/custom-cakes')
                      }}
                      className="mt-5 cursor-pointer rounded-full bg-burgundy px-6 py-2.5 text-sm font-medium text-ivory hover:bg-burgundy-dark"
                    >
                      Design a Custom Cake
                    </button>
                  </div>
                ) : (
                  <div className="grid gap-3 sm:grid-cols-2">
                    {results.map((product) => (
                      <button
                        key={product.id}
                        onClick={() => goToProduct(product)}
                        className="flex cursor-pointer items-center gap-4 rounded-2xl border border-blush bg-white p-3 text-left transition hover:border-burgundy hover:shadow-sm"
                      >
                        <img
                          src={product.images[0]}
                          alt={product.name}
                          className="h-20 w-20 shrink-0 rounded-xl object-cover"
                        />
                        <div className="min-w-0 flex-1">
                          <p className="text-[11px] font-medium tracking-wider text-rose uppercase">
                            {product.category}
                          </p>
                          <p className="truncate font-serif text-lg font-semibold text-chocolate">
                            {product.name}
                          </p>
                          <p className="mt-0.5 text-sm font-semibold text-burgundy">
                            From {formatINR(product.price)}
                          </p>
                        </div>
                      </button>
                    ))}
                  </div>
                )}
              </div>
            )}
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
