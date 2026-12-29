import { ArrowRight, Minus, Plus, Trash2 } from 'lucide-react'
import { Link } from 'react-router-dom'
import { EmptyCakeStandIllustration } from '../components/common/BakeryIllustrations'
import { useCart } from '../context/CartContext'
import { useDocumentMeta } from '../hooks/useDocumentMeta'
import { formatINR } from '../utils/whatsapp'

export default function Cart() {
  useDocumentMeta('Your Shopping Bag')
  const { items, subtotal, updateQty, removeItem, clearCart } = useCart()

  if (items.length === 0) {
    return (
      <div className="mx-auto flex max-w-xl flex-col items-center px-4 py-20 text-center">
        <EmptyCakeStandIllustration className="h-44 w-44" />
        <h1 className="mt-4 font-serif text-4xl font-semibold text-chocolate">
          Your sweet bag is empty
        </h1>
        <p className="mt-2 text-sm text-cocoa">
          Looks like you haven&apos;t added any treats yet. Let&apos;s fix that!
        </p>
        <Link
          to="/menu"
          className="mt-7 inline-flex items-center gap-2 rounded-full bg-burgundy px-7 py-3 text-sm font-medium text-ivory hover:bg-burgundy-dark"
        >
          Browse Our Menu
          <ArrowRight className="h-4 w-4" />
        </Link>
      </div>
    )
  }

  return (
    <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8">
      <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="font-script text-2xl text-rose">Almost ready</p>
          <h1 className="font-serif text-4xl font-semibold text-chocolate sm:text-5xl">
            Your Shopping Bag
          </h1>
        </div>
        <button
          onClick={clearCart}
          className="cursor-pointer text-xs font-medium text-cocoa underline underline-offset-4 hover:text-burgundy"
        >
          Clear bag
        </button>
      </div>

      <div className="grid gap-10 lg:grid-cols-12">
        <div className="space-y-4 lg:col-span-8">
          {items.map((item) => (
            <div
              key={item.key}
              className="flex gap-4 rounded-2xl border border-blush bg-white p-4 shadow-xs sm:gap-5 sm:p-5"
            >
              <img
                src={item.image}
                alt={item.name}
                className="h-24 w-24 shrink-0 rounded-xl border border-blush object-cover sm:h-28 sm:w-28"
              />
              <div className="flex min-w-0 flex-1 flex-col justify-between">
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <Link
                      to={`/product/${item.slug}`}
                      className="font-serif text-xl font-semibold text-chocolate hover:text-burgundy"
                    >
                      {item.name}
                    </Link>
                    <p className="text-xs text-cocoa">
                      {[item.weight, item.flavour].filter(Boolean).join(' · ') || item.category}
                    </p>
                    {item.cakeMessage && (
                      <p className="mt-1 font-script text-base text-burgundy">
                        Message: &ldquo;{item.cakeMessage}&rdquo;
                      </p>
                    )}
                  </div>
                  <button
                    onClick={() => removeItem(item.key)}
                    aria-label="Remove item"
                    className="cursor-pointer rounded-full p-1.5 text-cocoa hover:bg-rose/15 hover:text-burgundy"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>

                <div className="mt-3 flex items-center justify-between">
                  <div className="flex items-center gap-2 rounded-full border border-blush bg-ivory px-2 py-1">
                    <button
                      onClick={() => updateQty(item.key, -1)}
                      aria-label="Decrease quantity"
                      className="cursor-pointer rounded-full p-1 hover:bg-blush/50"
                    >
                      <Minus className="h-3.5 w-3.5" />
                    </button>
                    <span className="min-w-6 text-center text-sm font-semibold">{item.qty}</span>
                    <button
                      onClick={() => updateQty(item.key, 1)}
                      aria-label="Increase quantity"
                      className="cursor-pointer rounded-full p-1 hover:bg-blush/50"
                    >
                      <Plus className="h-3.5 w-3.5" />
                    </button>
                  </div>
                  <p className="font-serif text-2xl font-bold text-burgundy">
                    {formatINR(item.unitPrice * item.qty)}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>

        <aside className="lg:col-span-4">
          <div className="sticky top-28 rounded-3xl border border-blush bg-peach/45 p-6 shadow-xs">
            <h2 className="font-serif text-2xl font-semibold text-chocolate">Order Summary</h2>
            <div className="mt-5 space-y-3 border-b border-blush pb-4 text-sm">
              <div className="flex justify-between">
                <span className="text-cocoa">Subtotal</span>
                <span className="font-semibold text-chocolate">{formatINR(subtotal)}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-cocoa">Delivery / Taxes</span>
                <span className="text-xs text-cocoa">Confirmed on WhatsApp</span>
              </div>
            </div>
            <div className="mt-4 flex items-baseline justify-between">
              <span className="text-sm font-medium text-chocolate">Estimated Total</span>
              <span className="font-serif text-3xl font-bold text-burgundy">
                {formatINR(subtotal)}
              </span>
            </div>
            <Link
              to="/checkout"
              className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-full bg-burgundy py-3.5 text-sm font-medium text-ivory shadow-sm transition hover:bg-burgundy-dark"
            >
              Proceed to Enquiry
              <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              to="/menu"
              className="mt-3 block text-center text-xs font-medium text-burgundy hover:underline"
            >
              Continue Shopping
            </Link>
          </div>
        </aside>
      </div>
    </div>
  )
}
