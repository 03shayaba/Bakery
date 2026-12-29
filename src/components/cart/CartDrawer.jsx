import { AnimatePresence, motion } from 'framer-motion'
import { ArrowRight, Minus, Plus, ShoppingBag, Trash2, X } from 'lucide-react'
import { Link } from 'react-router-dom'
import { useCart } from '../../context/CartContext'
import { formatINR } from '../../utils/whatsapp'

export default function CartDrawer() {
  const { items, subtotal, itemCount, isDrawerOpen, closeDrawer, updateQty, removeItem } = useCart()

  return (
    <AnimatePresence>
      {isDrawerOpen && (
        <div className="fixed inset-0 z-50 flex justify-end">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={closeDrawer}
            className="absolute inset-0 bg-chocolate/50 backdrop-blur-xs"
          />

          <motion.aside
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 28, stiffness: 260 }}
            className="relative z-10 flex h-full w-full max-w-md flex-col bg-ivory shadow-2xl"
          >
            <div className="flex items-center justify-between border-b border-blush px-6 py-4">
              <div>
                <h2 className="font-serif text-2xl font-bold text-chocolate">Your Sweet Bag</h2>
                <p className="text-xs text-cocoa">
                  {itemCount} {itemCount === 1 ? 'item' : 'items'} selected
                </p>
              </div>
              <button
                onClick={closeDrawer}
                aria-label="Close shopping bag"
                className="cursor-pointer rounded-full p-2 text-chocolate transition hover:bg-blush/60 hover:text-burgundy"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto px-6 py-4">
              {items.length === 0 ? (
                <div className="flex h-full flex-col items-center justify-center text-center">
                  <span className="flex h-16 w-16 items-center justify-center rounded-full bg-blush/50 text-burgundy">
                    <ShoppingBag className="h-7 w-7" />
                  </span>
                  <h3 className="mt-4 font-serif text-2xl font-semibold text-chocolate">
                    Your bag is empty
                  </h3>
                  <p className="mt-2 max-w-xs text-sm text-cocoa">
                    Explore our freshly baked eggless cakes, cupcakes, brownies, and jars.
                  </p>
                  <Link
                    to="/menu"
                    onClick={closeDrawer}
                    className="mt-6 rounded-full bg-burgundy px-6 py-2.5 text-sm font-medium text-ivory hover:bg-burgundy-dark"
                  >
                    Browse Our Menu
                  </Link>
                </div>
              ) : (
                <ul className="divide-y divide-blush/70">
                  {items.map((item) => (
                    <li key={item.key} className="flex gap-4 py-4">
                      <img
                        src={item.image}
                        alt={item.name}
                        className="h-20 w-20 shrink-0 rounded-xl border border-blush object-cover"
                      />
                      <div className="min-w-0 flex-1">
                        <Link
                          to={`/product/${item.slug}`}
                          onClick={closeDrawer}
                          className="block truncate font-serif text-lg font-semibold text-chocolate hover:text-burgundy"
                        >
                          {item.name}
                        </Link>
                        <p className="text-xs text-cocoa">
                          {[item.weight, item.flavour].filter(Boolean).join(' · ') || item.category}
                        </p>
                        {item.cakeMessage && (
                          <p className="mt-0.5 truncate font-script text-sm text-burgundy">
                            &ldquo;{item.cakeMessage}&rdquo;
                          </p>
                        )}
                        <div className="mt-2.5 flex items-center justify-between">
                          <div className="flex items-center gap-1.5 rounded-full border border-blush bg-white px-1.5 py-0.5">
                            <button
                              onClick={() => updateQty(item.key, -1)}
                              aria-label="Decrease quantity"
                              className="cursor-pointer rounded-full p-1 text-chocolate hover:bg-blush/50"
                            >
                              <Minus className="h-3 w-3" />
                            </button>
                            <span className="min-w-5 text-center text-xs font-semibold">
                              {item.qty}
                            </span>
                            <button
                              onClick={() => updateQty(item.key, 1)}
                              aria-label="Increase quantity"
                              className="cursor-pointer rounded-full p-1 text-chocolate hover:bg-blush/50"
                            >
                              <Plus className="h-3 w-3" />
                            </button>
                          </div>
                          <div className="flex items-center gap-2">
                            <span className="text-sm font-semibold text-burgundy">
                              {formatINR(item.unitPrice * item.qty)}
                            </span>
                            <button
                              onClick={() => removeItem(item.key)}
                              aria-label="Remove item"
                              className="cursor-pointer rounded-full p-1 text-cocoa/70 hover:bg-rose/15 hover:text-burgundy"
                            >
                              <Trash2 className="h-3.5 w-3.5" />
                            </button>
                          </div>
                        </div>
                      </div>
                    </li>
                  ))}
                </ul>
              )}
            </div>

            {items.length > 0 && (
              <div className="border-t border-blush bg-peach/45 p-6">
                <div className="flex items-center justify-between">
                  <span className="text-sm text-cocoa">Estimated Subtotal</span>
                  <span className="font-serif text-2xl font-bold text-burgundy">
                    {formatINR(subtotal)}
                  </span>
                </div>
                <p className="mt-1 text-[11px] text-cocoa">
                  Indicative demo pricing. Final availability &amp; any delivery fee confirmed on WhatsApp.
                </p>
                <div className="mt-4 grid grid-cols-2 gap-3">
                  <Link
                    to="/cart"
                    onClick={closeDrawer}
                    className="inline-flex items-center justify-center rounded-full border border-chocolate/20 bg-white py-2.5 text-sm font-medium text-chocolate transition hover:border-burgundy hover:text-burgundy"
                  >
                    View Bag
                  </Link>
                  <Link
                    to="/checkout"
                    onClick={closeDrawer}
                    className="inline-flex items-center justify-center gap-1.5 rounded-full bg-burgundy py-2.5 text-sm font-medium text-ivory shadow-sm transition hover:bg-burgundy-dark"
                  >
                    Enquire
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </div>
              </div>
            )}
          </motion.aside>
        </div>
      )}
    </AnimatePresence>
  )
}
