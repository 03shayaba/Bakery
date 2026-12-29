import { AnimatePresence, motion } from 'framer-motion'
import { Heart, Maximize2, MessageCircle, Minus, Plus, ShoppingBag, X } from 'lucide-react'
import { useEffect, useMemo, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { EgglessBadge } from '../components/common/BakeryIllustrations'
import WhatsAppPreviewModal from '../components/common/WhatsAppPreviewModal'
import ProductCard from '../components/products/ProductCard'
import { useCart } from '../context/CartContext'
import { useWishlist } from '../context/WishlistContext'
import { PRODUCTS } from '../data/products'
import { useDocumentMeta } from '../hooks/useDocumentMeta'
import { calculateProductPrice } from '../utils/priceCalculator'
import { buildProductEnquiryMessage, formatINR } from '../utils/whatsapp'

const RECENT_KEY = 'sk_home_bakers_recently_viewed'

export default function ProductDetails() {
  const { slug } = useParams()
  const product = PRODUCTS.find((p) => p.slug === slug)
  const { addItem } = useCart()
  const { isWishlisted, toggleWishlist } = useWishlist()

  const [activeImage, setActiveImage] = useState(0)
  const [fullscreen, setFullscreen] = useState(false)
  const [weight, setWeight] = useState('')
  const [flavour, setFlavour] = useState('')
  const [qty, setQty] = useState(1)
  const [cakeMessage, setCakeMessage] = useState('')
  const [specialInstructions, setSpecialInstructions] = useState('')
  const [preferredDate, setPreferredDate] = useState('')
  const [waModalOpen, setWaModalOpen] = useState(false)
  const [recentlyViewed, setRecentlyViewed] = useState([])

  useDocumentMeta(product ? product.name : 'Product Not Found', product?.description)

  useEffect(() => {
    if (!product) return
    setActiveImage(0)
    setWeight(product.weights?.[0] || product.unitLabel || '')
    setFlavour(product.flavour || product.availableFlavours?.[0] || '')
    setQty(1)
    setCakeMessage('')
    setSpecialInstructions('')

    try {
      const existing = JSON.parse(localStorage.getItem(RECENT_KEY) || '[]')
      const updated = [product.id, ...existing.filter((id) => id !== product.id)].slice(0, 6)
      localStorage.setItem(RECENT_KEY, JSON.stringify(updated))
      setRecentlyViewed(
        updated
          .filter((id) => id !== product.id)
          .map((id) => PRODUCTS.find((p) => p.id === id))
          .filter(Boolean)
          .slice(0, 4),
      )
    } catch {
      // ignore
    }
  }, [product])

  const unitPrice = useMemo(
    () => calculateProductPrice(product, weight, flavour),
    [product, weight, flavour],
  )

  if (!product) {
    return (
      <div className="mx-auto max-w-2xl px-4 py-24 text-center">
        <h1 className="font-serif text-4xl font-semibold text-chocolate">Treat not found</h1>
        <p className="mt-3 text-cocoa">That item may have been renamed or moved off the menu.</p>
        <Link
          to="/menu"
          className="mt-6 inline-flex rounded-full bg-burgundy px-6 py-3 text-sm font-medium text-ivory"
        >
          Back to Our Menu
        </Link>
      </div>
    )
  }

  const saved = isWishlisted(product.id)
  const related = PRODUCTS.filter(
    (p) => p.id !== product.id && (p.category === product.category || p.flavour === product.flavour),
  ).slice(0, 4)

  const waMessage = buildProductEnquiryMessage({
    name: product.name,
    weight,
    flavour,
    quantity: qty,
    cakeMessage,
    preferredDate,
    specialInstructions,
    estimatedTotal: unitPrice * qty,
  })

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8 lg:py-12">
      {/* Breadcrumbs */}
      <nav className="mb-6 flex flex-wrap items-center gap-2 text-xs text-cocoa" aria-label="Breadcrumb">
        <Link to="/" className="hover:text-burgundy">Home</Link>
        <span>/</span>
        <Link to="/menu" className="hover:text-burgundy">Menu</Link>
        <span>/</span>
        <Link
          to={`/menu?category=${encodeURIComponent(product.category)}`}
          className="hover:text-burgundy"
        >
          {product.category}
        </Link>
        <span>/</span>
        <span className="font-medium text-burgundy">{product.name}</span>
      </nav>

      <div className="grid gap-10 lg:grid-cols-12">
        {/* Left: Images */}
        <div className="lg:col-span-6">
          <div className="group relative overflow-hidden rounded-[2rem] border border-blush bg-white shadow-sm">
            <img
              src={product.images[activeImage]}
              alt={product.name}
              className="aspect-[4/5] w-full cursor-zoom-in object-cover transition duration-500 group-hover:scale-105"
              onClick={() => setFullscreen(true)}
            />
            <button
              onClick={() => setFullscreen(true)}
              aria-label="Open fullscreen gallery"
              className="absolute right-4 bottom-4 cursor-pointer rounded-full bg-ivory/90 p-2.5 text-chocolate shadow-md hover:bg-burgundy hover:text-ivory"
            >
              <Maximize2 className="h-4 w-4" />
            </button>
          </div>

          {product.images.length > 1 && (
            <div className="mt-4 flex gap-3 overflow-x-auto pb-1">
              {product.images.map((img, idx) => (
                <button
                  key={idx}
                  onClick={() => setActiveImage(idx)}
                  className={`h-20 w-20 shrink-0 cursor-pointer overflow-hidden rounded-xl border-2 transition ${
                    activeImage === idx ? 'border-burgundy' : 'border-blush opacity-75 hover:opacity-100'
                  }`}
                >
                  <img src={img} alt={`${product.name} view ${idx + 1}`} className="h-full w-full object-cover" />
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Right: Configurator */}
        <div className="lg:col-span-6">
          <div className="flex flex-wrap items-center gap-2.5">
            <span className="text-xs font-semibold tracking-[0.16em] text-rose uppercase">
              {product.category}
            </span>
            {product.isEggless && <EgglessBadge />}
            <span className="rounded-full bg-peach px-2.5 py-0.5 text-[11px] font-medium text-chocolate">
              {product.availability}
            </span>
          </div>

          <h1 className="mt-2 font-serif text-4xl font-semibold leading-tight text-chocolate sm:text-5xl">
            {product.name}
          </h1>

          <div className="mt-3 flex items-baseline gap-3">
            <span className="font-serif text-3xl font-bold text-burgundy">
              {formatINR(unitPrice * qty)}
            </span>
            <span className="text-xs text-cocoa">
              {qty > 1 ? `(${formatINR(unitPrice)} each) · ` : ''}Indicative sample price
            </span>
          </div>

          <p className="mt-4 text-sm leading-relaxed text-cocoa sm:text-base">
            {product.description}
          </p>

          {/* Weight */}
          {product.weights?.length > 0 && (
            <div className="mt-6">
              <p className="mb-2 text-xs font-semibold tracking-wider text-chocolate uppercase">
                Select Weight
              </p>
              <div className="flex flex-wrap gap-2">
                {product.weights.map((w) => (
                  <button
                    key={w}
                    onClick={() => setWeight(w)}
                    className={`cursor-pointer rounded-full border px-4 py-2 text-sm font-medium transition ${
                      weight === w
                        ? 'border-burgundy bg-burgundy text-ivory'
                        : 'border-blush bg-white text-chocolate hover:border-burgundy'
                    }`}
                  >
                    {w}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Flavour */}
          {product.availableFlavours?.length > 0 && (
            <div className="mt-5">
              <label className="mb-2 block text-xs font-semibold tracking-wider text-chocolate uppercase">
                Select Flavour
              </label>
              <select
                value={flavour}
                onChange={(e) => setFlavour(e.target.value)}
                className="w-full rounded-xl border border-blush bg-white px-4 py-2.5 text-sm text-chocolate focus:border-burgundy focus:outline-none"
              >
                {product.availableFlavours.map((f) => (
                  <option key={f} value={f}>
                    {f}
                  </option>
                ))}
              </select>
            </div>
          )}

          {/* Cake Message & Date */}
          <div className="mt-5 grid gap-4 sm:grid-cols-2">
            <div>
              <label className="mb-1.5 block text-xs font-semibold tracking-wider text-chocolate uppercase">
                Cake Message (optional)
              </label>
              <input
                type="text"
                maxLength={40}
                value={cakeMessage}
                onChange={(e) => setCakeMessage(e.target.value)}
                placeholder="e.g. Happy Birthday!"
                className="w-full rounded-xl border border-blush bg-white px-4 py-2.5 text-sm text-chocolate placeholder:text-cocoa/50 focus:border-burgundy focus:outline-none"
              />
            </div>
            <div>
              <label className="mb-1.5 block text-xs font-semibold tracking-wider text-chocolate uppercase">
                Preferred Date
              </label>
              <input
                type="date"
                value={preferredDate}
                onChange={(e) => setPreferredDate(e.target.value)}
                className="w-full rounded-xl border border-blush bg-white px-4 py-2.5 text-sm text-chocolate focus:border-burgundy focus:outline-none"
              />
            </div>
          </div>

          <div className="mt-4">
            <label className="mb-1.5 block text-xs font-semibold tracking-wider text-chocolate uppercase">
              Special Instructions (optional)
            </label>
            <textarea
              rows={2}
              value={specialInstructions}
              onChange={(e) => setSpecialInstructions(e.target.value)}
              placeholder="Colour preferences, less sweet, allergy notes..."
              className="w-full rounded-xl border border-blush bg-white px-4 py-2.5 text-sm text-chocolate placeholder:text-cocoa/50 focus:border-burgundy focus:outline-none"
            />
          </div>

          {/* Quantity + Actions */}
          <div className="mt-6 flex flex-wrap items-center gap-3">
            <div className="flex items-center gap-2 rounded-full border border-blush bg-white px-2 py-1.5">
              <button
                onClick={() => setQty((q) => Math.max(1, q - 1))}
                aria-label="Decrease quantity"
                className="cursor-pointer rounded-full p-1.5 text-chocolate hover:bg-blush/50"
              >
                <Minus className="h-4 w-4" />
              </button>
              <span className="min-w-6 text-center text-sm font-semibold">{qty}</span>
              <button
                onClick={() => setQty((q) => q + 1)}
                aria-label="Increase quantity"
                className="cursor-pointer rounded-full p-1.5 text-chocolate hover:bg-blush/50"
              >
                <Plus className="h-4 w-4" />
              </button>
            </div>

            <button
              onClick={() =>
                addItem({
                  product,
                  weight,
                  flavour,
                  cakeMessage,
                  specialInstructions,
                  preferredDate,
                  qty,
                  unitPrice,
                  openDrawer: true,
                })
              }
              className="inline-flex flex-1 cursor-pointer items-center justify-center gap-2 rounded-full bg-burgundy px-6 py-3.5 text-sm font-medium text-ivory shadow-sm transition hover:bg-burgundy-dark"
            >
              <ShoppingBag className="h-4 w-4" />
              Add to Bag
            </button>

            <button
              onClick={() => toggleWishlist(product.id, product.name)}
              aria-label="Toggle wishlist"
              className="flex h-12 w-12 cursor-pointer items-center justify-center rounded-full border border-blush bg-white text-burgundy transition hover:border-burgundy"
            >
              <Heart className={`h-5 w-5 ${saved ? 'fill-burgundy' : ''}`} />
            </button>
          </div>

          <button
            onClick={() => setWaModalOpen(true)}
            className="mt-3 inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-full border border-burgundy/40 bg-ivory py-3 text-sm font-medium text-burgundy transition hover:bg-blush/40"
          >
            <MessageCircle className="h-4 w-4" />
            Enquire via WhatsApp
          </button>

          {/* Details Cards */}
          <div className="mt-8 space-y-4 border-t border-blush pt-6 text-sm">
            <div>
              <h2 className="font-serif text-lg font-semibold text-chocolate">Ingredients (Sample)</h2>
              <p className="mt-1 text-cocoa">{product.ingredients}</p>
            </div>
            <div>
              <h2 className="font-serif text-lg font-semibold text-chocolate">Allergen Information</h2>
              <p className="mt-1 text-cocoa">
                Prepared in a home kitchen that may handle dairy, wheat/gluten, soy, cocoa, and
                nuts. Please discuss any specific allergies directly on WhatsApp before ordering.
              </p>
            </div>
            <div>
              <h2 className="font-serif text-lg font-semibold text-chocolate">Storage &amp; Ordering</h2>
              <p className="mt-1 text-cocoa">{product.storageInstructions}</p>
            </div>
          </div>
        </div>
      </div>

      {/* Related Products */}
      {related.length > 0 && (
        <section className="mt-20 border-t border-blush/70 pt-14">
          <h2 className="mb-8 font-serif text-3xl font-semibold text-chocolate">
            You might also <em className="italic text-burgundy">love</em>
          </h2>
          <div className="grid grid-cols-2 items-stretch gap-3 sm:gap-5 md:grid-cols-3 lg:grid-cols-4 lg:gap-6">
            {related.map((item) => (
              <ProductCard key={item.id} product={item} />
            ))}
          </div>
        </section>
      )}

      {/* Recently Viewed */}
      {recentlyViewed.length > 0 && (
        <section className="mt-16 border-t border-blush/70 pt-12">
          <h2 className="mb-8 font-serif text-3xl font-semibold text-chocolate">
            Recently viewed
          </h2>
          <div className="grid grid-cols-2 items-stretch gap-3 sm:gap-5 md:grid-cols-3 lg:grid-cols-4 lg:gap-6">
            {recentlyViewed.map((item) => (
              <ProductCard key={item.id} product={item} />
            ))}
          </div>
        </section>
      )}

      {/* Fullscreen Lightbox */}
      <AnimatePresence>
        {fullscreen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setFullscreen(false)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-chocolate/90 p-4 backdrop-blur-xs"
          >
            <button
              onClick={() => setFullscreen(false)}
              aria-label="Close fullscreen image"
              className="absolute top-5 right-5 cursor-pointer rounded-full bg-ivory/90 p-2 text-chocolate"
            >
              <X className="h-5 w-5" />
            </button>
            <img
              src={product.images[activeImage]}
              alt={product.name}
              className="max-h-[88vh] max-w-full rounded-2xl object-contain"
              onClick={(e) => e.stopPropagation()}
            />
          </motion.div>
        )}
      </AnimatePresence>

      <WhatsAppPreviewModal
        isOpen={waModalOpen}
        onClose={() => setWaModalOpen(false)}
        title="Product Enquiry on WhatsApp"
        message={waMessage}
      />
    </div>
  )
}
