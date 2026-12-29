import { Check, Eye, Heart, ShoppingBag } from 'lucide-react'
import { useState } from 'react'
import { Link } from 'react-router-dom'
import { useCart } from '../../context/CartContext'
import { useWishlist } from '../../context/WishlistContext'
import { formatINR } from '../../utils/whatsapp'
import { EgglessBadge } from '../common/BakeryIllustrations'

export default function ProductCard({ product, onQuickView }) {
  const { addItem } = useCart()
  const { isWishlisted, toggleWishlist } = useWishlist()
  const [justAdded, setJustAdded] = useState(false)
  const saved = isWishlisted(product.id)
  const primaryImage = product.images?.[0]
  const secondaryImage = product.images?.[1] || primaryImage

  const handleQuickAdd = (e) => {
    e.preventDefault()
    addItem({
      product,
      weight: product.weights?.[0] || product.unitLabel || '',
      flavour: product.flavour,
      qty: 1,
      unitPrice: product.price,
    })
    setJustAdded(true)
    setTimeout(() => setJustAdded(false), 1200)
  }

  return (
    <article className="group flex h-full min-w-0 flex-col overflow-hidden rounded-t-[1.75rem] rounded-b-2xl border border-blush/80 bg-white/90 shadow-xs transition duration-300 hover:-translate-y-1 hover:border-rose/60 hover:shadow-md">
      {/* Image Frame */}
      <div className="relative shrink-0 overflow-hidden bg-peach/40">
        <Link to={`/product/${product.slug}`} className="block aspect-[4/5] w-full overflow-hidden">
          <img
            src={primaryImage}
            alt={product.name}
            loading="lazy"
            className={`h-full w-full object-cover transition duration-700 ${
              secondaryImage !== primaryImage
                ? 'group-hover:scale-105 group-hover:opacity-0'
                : 'group-hover:scale-105'
            }`}
          />
          {secondaryImage !== primaryImage && (
            <img
              src={secondaryImage}
              alt={`${product.name} alternate view`}
              loading="lazy"
              className="absolute inset-0 h-full w-full object-cover opacity-0 transition duration-700 group-hover:scale-105 group-hover:opacity-100"
            />
          )}
        </Link>

        {/* Top Badges */}
        <div className="pointer-events-none absolute top-2.5 left-2.5 flex flex-wrap gap-1.5 sm:top-3 sm:left-3">
          {product.isEggless && <EgglessBadge className="px-2 py-0.5 text-[10px] sm:px-2.5 sm:text-[11px]" />}
        </div>

        {/* Wishlist Button */}
        <button
          onClick={() => toggleWishlist(product.id, product.name)}
          aria-label={saved ? 'Remove from wishlist' : 'Add to wishlist'}
          className="absolute top-2.5 right-2.5 flex h-8 w-8 cursor-pointer items-center justify-center rounded-full bg-ivory/95 text-burgundy shadow-sm backdrop-blur-xs transition hover:scale-105 hover:bg-white sm:top-3 sm:right-3 sm:h-9 sm:w-9"
        >
          <Heart className={`h-3.5 w-3.5 transition sm:h-4 sm:w-4 ${saved ? 'fill-burgundy text-burgundy' : ''}`} />
        </button>

        {/* Hover Quick View (Desktop) + Compact Icon (Mobile) */}
        {onQuickView && (
          <>
            <button
              onClick={() => onQuickView(product)}
              aria-label={`Quick view ${product.name}`}
              className="absolute right-2.5 bottom-2.5 flex h-8 w-8 cursor-pointer items-center justify-center rounded-full bg-ivory/95 text-chocolate shadow-sm backdrop-blur-xs transition hover:bg-burgundy hover:text-ivory sm:hidden"
            >
              <Eye className="h-3.5 w-3.5" />
            </button>
            <button
              onClick={() => onQuickView(product)}
              className="absolute right-3 bottom-3 left-3 hidden translate-y-2 cursor-pointer items-center justify-center gap-1.5 rounded-full bg-ivory/95 py-2 text-xs font-semibold text-chocolate opacity-0 shadow-md backdrop-blur-xs transition duration-300 group-hover:translate-y-0 group-hover:opacity-100 hover:bg-burgundy hover:text-ivory sm:flex"
            >
              <Eye className="h-3.5 w-3.5" />
              Quick View
            </button>
          </>
        )}
      </div>

      {/* Equal-Height Info Body */}
      <div className="flex flex-1 flex-col p-3.5 sm:p-4">
        <p className="truncate text-[10px] font-semibold tracking-[0.14em] text-rose uppercase sm:text-[11px]">
          {product.category}
        </p>

        <Link
          to={`/product/${product.slug}`}
          className="mt-1 line-clamp-2 min-h-[2.6em] font-serif text-base font-semibold leading-snug text-chocolate transition hover:text-burgundy sm:text-[19px]"
          title={product.name}
        >
          {product.name}
        </Link>

        {/* Bottom-Aligned Price & CTA */}
        <div className="mt-auto pt-3">
          <div className="flex flex-wrap items-baseline justify-between gap-x-2 gap-y-0.5">
            <p className="shrink-0 text-sm font-semibold text-burgundy sm:text-[15px]">
              From {formatINR(product.price)}
            </p>
            {product.weights?.length > 0 ? (
              <span className="truncate text-[11px] text-cocoa">
                {product.weights[0]} – {product.weights[product.weights.length - 1]}
              </span>
            ) : (
              product.unitLabel && (
                <span className="truncate text-[11px] text-cocoa" title={product.unitLabel}>
                  {product.unitLabel}
                </span>
              )
            )}
          </div>

          <button
            onClick={handleQuickAdd}
            className={`mt-3 inline-flex w-full cursor-pointer items-center justify-center gap-1.5 rounded-full border py-2 text-xs font-semibold transition sm:gap-2 sm:py-2.5 sm:text-sm ${
              justAdded
                ? 'border-emerald-700 bg-emerald-700 text-white'
                : 'border-burgundy/30 bg-ivory text-burgundy hover:border-burgundy hover:bg-burgundy hover:text-ivory'
            }`}
          >
            {justAdded ? (
              <>
                <Check className="h-3.5 w-3.5 shrink-0" />
                <span>Added!</span>
              </>
            ) : (
              <>
                <ShoppingBag className="h-3.5 w-3.5 shrink-0" />
                <span>Add to Bag</span>
              </>
            )}
          </button>
        </div>
      </div>
    </article>
  )
}
