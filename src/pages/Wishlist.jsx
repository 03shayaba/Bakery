import { Heart, ShoppingBag, Trash2 } from 'lucide-react'
import { Link } from 'react-router-dom'
import { useCart } from '../context/CartContext'
import { useWishlist } from '../context/WishlistContext'
import { PRODUCTS } from '../data/products'
import { useDocumentMeta } from '../hooks/useDocumentMeta'
import { formatINR } from '../utils/whatsapp'

export default function Wishlist() {
  useDocumentMeta('Your Wishlist')
  const { ids, removeFromWishlist } = useWishlist()
  const { addItem } = useCart()

  const items = ids.map((id) => PRODUCTS.find((p) => p.id === id)).filter(Boolean)

  return (
    <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8">
      <div className="mb-10">
        <p className="font-script text-2xl text-rose">Saved favourites</p>
        <h1 className="font-serif text-4xl font-semibold text-chocolate sm:text-5xl">
          Your Wishlist
        </h1>
      </div>

      {items.length === 0 ? (
        <div className="rounded-3xl border border-dashed border-blush bg-white/70 px-6 py-20 text-center">
          <span className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-blush/50 text-burgundy">
            <Heart className="h-7 w-7" />
          </span>
          <h2 className="mt-4 font-serif text-3xl font-semibold text-chocolate">
            Nothing saved yet
          </h2>
          <p className="mt-2 text-sm text-cocoa">
            Tap the heart on any cake or treat to keep it handy for your next celebration.
          </p>
          <Link
            to="/menu"
            className="mt-6 inline-flex rounded-full bg-burgundy px-7 py-3 text-sm font-medium text-ivory"
          >
            Explore Our Menu
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-2 items-stretch gap-3 sm:gap-5 lg:grid-cols-3 lg:gap-6">
          {items.map((product) => (
            <div key={product.id} className="flex h-full min-w-0 flex-col overflow-hidden rounded-2xl border border-blush bg-white shadow-xs">
              <Link to={`/product/${product.slug}`} className="block aspect-[4/3] shrink-0 overflow-hidden bg-peach/40">
                <img src={product.images[0]} alt={product.name} className="h-full w-full object-cover transition duration-500 hover:scale-105" />
              </Link>
              <div className="flex flex-1 flex-col p-3.5 sm:p-5">
                <p className="truncate text-[10px] font-semibold tracking-wider text-rose uppercase sm:text-[11px]">
                  {product.category}
                </p>
                <Link to={`/product/${product.slug}`} className="mt-1 line-clamp-2 min-h-[2.6em] font-serif text-base font-semibold leading-snug text-chocolate hover:text-burgundy sm:text-xl">
                  {product.name}
                </Link>
                <div className="mt-auto pt-3">
                  <p className="text-sm font-semibold text-burgundy">
                    From {formatINR(product.price)}
                  </p>
                  <div className="mt-3 flex gap-2">
                    <button
                      onClick={() => {
                        addItem({
                          product,
                          weight: product.weights?.[0] || product.unitLabel || '',
                          flavour: product.flavour,
                          unitPrice: product.price,
                          qty: 1,
                          openDrawer: true,
                        })
                        removeFromWishlist(product.id)
                      }}
                      className="inline-flex flex-1 cursor-pointer items-center justify-center gap-1.5 rounded-full bg-burgundy py-2 text-xs font-medium text-ivory hover:bg-burgundy-dark"
                    >
                      <ShoppingBag className="h-3.5 w-3.5 shrink-0" />
                      <span>Move to Bag</span>
                    </button>
                    <button
                      onClick={() => removeFromWishlist(product.id)}
                      aria-label="Remove from wishlist"
                      className="shrink-0 cursor-pointer rounded-full border border-blush p-2 text-cocoa hover:bg-rose/15 hover:text-burgundy"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
