import { Minus, Plus, ShoppingBag, Trash2, X } from 'lucide-react'
import { useState } from 'react'

export default function CartDrawer({
  isOpen,
  onClose,
  items,
  onUpdateQty,
  onRemove,
  onClear,
}) {
  const [orderPlaced, setOrderPlaced] = useState(false)

  if (!isOpen) return null

  const subtotal = items.reduce((sum, item) => sum + item.price * item.qty, 0)

  const handleCheckout = () => {
    setOrderPlaced(true)
    onClear()
    setTimeout(() => {
      setOrderPlaced(false)
      onClose()
    }, 1800)
  }

  return (
    <div className="fixed inset-0 z-50 flex justify-end">
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-stone-950/40 backdrop-blur-xs"
        onClick={onClose}
      />

      {/* Drawer Panel */}
      <aside className="relative z-10 flex h-full w-full max-w-md flex-col bg-white shadow-2xl">
        <div className="flex items-center justify-between border-b border-stone-200 px-6 py-4">
          <h2 className="font-[var(--font-display)] text-xl font-bold text-stone-900">
            Your Order
          </h2>
          <button
            onClick={onClose}
            aria-label="Close cart"
            className="cursor-pointer rounded-full p-2 text-stone-500 transition hover:bg-stone-100 hover:text-stone-900"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-6 py-4">
          {orderPlaced ? (
            <div className="flex h-full flex-col items-center justify-center text-center">
              <span className="text-5xl">🎉</span>
              <h3 className="mt-4 font-[var(--font-display)] text-xl font-bold text-stone-900">
                Order received!
              </h3>
              <p className="mt-2 text-sm text-stone-600">
                (Demo checkout — no payment was charged.)
              </p>
            </div>
          ) : items.length === 0 ? (
            <div className="flex h-full flex-col items-center justify-center text-center text-stone-500">
              <ShoppingBag className="h-10 w-10 text-stone-300" />
              <p className="mt-3 font-medium text-stone-700">Your cart is empty</p>
              <p className="mt-1 text-sm">Add something warm from the menu.</p>
            </div>
          ) : (
            <ul className="divide-y divide-stone-100">
              {items.map((item) => (
                <li key={item.id} className="flex items-center gap-4 py-4">
                  <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-xl bg-amber-100 text-2xl">
                    {item.emoji}
                  </span>
                  <div className="min-w-0 flex-1">
                    <p className="truncate font-semibold text-stone-900">{item.name}</p>
                    <p className="text-sm text-amber-800">
                      ${(item.price * item.qty).toFixed(2)}
                    </p>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <button
                      onClick={() => onUpdateQty(item.id, -1)}
                      aria-label="Decrease quantity"
                      className="cursor-pointer rounded-lg border border-stone-200 p-1 text-stone-600 hover:bg-stone-100"
                    >
                      <Minus className="h-3.5 w-3.5" />
                    </button>
                    <span className="w-6 text-center text-sm font-semibold">
                      {item.qty}
                    </span>
                    <button
                      onClick={() => onUpdateQty(item.id, 1)}
                      aria-label="Increase quantity"
                      className="cursor-pointer rounded-lg border border-stone-200 p-1 text-stone-600 hover:bg-stone-100"
                    >
                      <Plus className="h-3.5 w-3.5" />
                    </button>
                    <button
                      onClick={() => onRemove(item.id)}
                      aria-label="Remove item"
                      className="ml-1 cursor-pointer rounded-lg p-1 text-stone-400 hover:bg-rose-50 hover:text-rose-600"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>

        {items.length > 0 && (
          <div className="border-t border-stone-200 bg-amber-50/50 p-6">
            <div className="flex items-center justify-between text-base font-semibold text-stone-900">
              <span>Subtotal</span>
              <span>${subtotal.toFixed(2)}</span>
            </div>
            <p className="mt-1 text-xs text-stone-500">
              Pickup ready in about 15 minutes.
            </p>
            <button
              onClick={handleCheckout}
              className="mt-4 w-full cursor-pointer rounded-xl bg-amber-600 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-amber-700"
            >
              Place Demo Order
            </button>
          </div>
        )}
      </aside>
    </div>
  )
}
