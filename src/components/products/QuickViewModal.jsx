import { AnimatePresence, motion } from 'framer-motion'
import { ArrowRight, ShoppingBag, X } from 'lucide-react'
import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { useCart } from '../../context/CartContext'
import { calculateProductPrice } from '../../utils/priceCalculator'
import { formatINR } from '../../utils/whatsapp'
import { EgglessBadge } from '../common/BakeryIllustrations'

export default function QuickViewModal({ product, onClose }) {
  const { addItem } = useCart()
  const [selectedWeight, setSelectedWeight] = useState('')
  const [selectedFlavour, setSelectedFlavour] = useState('')

  useEffect(() => {
    if (product) {
      setSelectedWeight(product.weights?.[0] || product.unitLabel || '')
      setSelectedFlavour(product.flavour || product.availableFlavours?.[0] || '')
    }
  }, [product])

  const unitPrice = product ? calculateProductPrice(product, selectedWeight, selectedFlavour) : 0

  return (
    <AnimatePresence>
      {product && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-chocolate/55 backdrop-blur-xs"
          />
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.97 }}
            className="relative z-10 grid w-full max-w-3xl overflow-hidden rounded-3xl border border-blush bg-ivory shadow-2xl md:grid-cols-2"
          >
            <button
              onClick={onClose}
              aria-label="Close quick view"
              className="absolute top-3 right-3 z-20 cursor-pointer rounded-full bg-ivory/90 p-2 text-chocolate shadow-sm hover:bg-blush hover:text-burgundy"
            >
              <X className="h-4 w-4" />
            </button>

            <div className="aspect-square bg-peach/40 md:aspect-auto">
              <img
                src={product.images?.[0]}
                alt={product.name}
                className="h-full w-full object-cover"
              />
            </div>

            <div className="flex flex-col p-6 sm:p-7">
              <div className="flex flex-wrap items-center gap-2">
                <span className="text-xs font-semibold tracking-widest text-rose uppercase">
                  {product.category}
                </span>
                {product.isEggless && <EgglessBadge />}
              </div>

              <h3 className="mt-2 font-serif text-3xl font-bold leading-tight text-chocolate">
                {product.name}
              </h3>

              <p className="mt-2 text-2xl font-semibold text-burgundy">
                {formatINR(unitPrice)}
                <span className="ml-2 text-xs font-normal text-cocoa">(indicative)</span>
              </p>

              <p className="mt-3 text-sm leading-relaxed text-cocoa">{product.description}</p>

              {product.weights?.length > 0 && (
                <div className="mt-4">
                  <p className="mb-1.5 text-xs font-semibold text-chocolate">Select Weight</p>
                  <div className="flex flex-wrap gap-2">
                    {product.weights.map((w) => (
                      <button
                        key={w}
                        onClick={() => setSelectedWeight(w)}
                        className={`cursor-pointer rounded-full border px-3.5 py-1 text-xs font-medium transition ${
                          selectedWeight === w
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

              {product.availableFlavours?.length > 0 && (
                <div className="mt-4">
                  <p className="mb-1.5 text-xs font-semibold text-chocolate">Flavour</p>
                  <select
                    value={selectedFlavour}
                    onChange={(e) => setSelectedFlavour(e.target.value)}
                    className="w-full rounded-xl border border-blush bg-white px-3 py-2 text-sm text-chocolate focus:border-burgundy focus:outline-none"
                  >
                    {product.availableFlavours.map((f) => (
                      <option key={f} value={f}>
                        {f}
                      </option>
                    ))}
                  </select>
                </div>
              )}

              <div className="mt-6 flex flex-col gap-2.5 sm:flex-row">
                <button
                  onClick={() => {
                    addItem({
                      product,
                      weight: selectedWeight,
                      flavour: selectedFlavour,
                      unitPrice,
                      qty: 1,
                      openDrawer: true,
                    })
                    onClose()
                  }}
                  className="inline-flex flex-1 cursor-pointer items-center justify-center gap-2 rounded-full bg-burgundy py-2.5 text-sm font-medium text-ivory hover:bg-burgundy-dark"
                >
                  <ShoppingBag className="h-4 w-4" />
                  Add to Bag
                </button>
                <Link
                  to={`/product/${product.slug}`}
                  onClick={onClose}
                  className="inline-flex items-center justify-center gap-1 rounded-full border border-chocolate/20 bg-white px-5 py-2.5 text-sm font-medium text-chocolate hover:border-burgundy hover:text-burgundy"
                >
                  Details
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  )
}
