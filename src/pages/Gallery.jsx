import { AnimatePresence, motion } from 'framer-motion'
import { ChevronLeft, ChevronRight, MessageCircle, X } from 'lucide-react'
import { useState } from 'react'
import WhatsAppPreviewModal from '../components/common/WhatsAppPreviewModal'
import { GALLERY_CATEGORIES, GALLERY_ITEMS } from '../data/gallery'
import { useDocumentMeta } from '../hooks/useDocumentMeta'
import { buildGalleryEnquiryMessage } from '../utils/whatsapp'

export default function Gallery() {
  useDocumentMeta('Bakery Gallery', 'Explore handcrafted eggless cakes, bento boxes, cupcakes, brownies, and chocolates from S.K. Home Bakers.')

  const [category, setCategory] = useState('All')
  const [lightboxIdx, setLightboxIdx] = useState(null)
  const [enquiryItem, setEnquiryItem] = useState(null)

  const items = category === 'All' ? GALLERY_ITEMS : GALLERY_ITEMS.filter((i) => i.category === category)
  const activeItem = lightboxIdx !== null ? items[lightboxIdx] : null

  const prev = () => setLightboxIdx((i) => (i - 1 + items.length) % items.length)
  const next = () => setLightboxIdx((i) => (i + 1) % items.length)

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
      <div className="mb-10 text-center">
        <p className="font-script text-2xl text-rose">Curated Lookbook</p>
        <h1 className="mt-1 font-serif text-4xl font-semibold text-chocolate sm:text-5xl">
          The Bakery <em className="italic text-burgundy">Gallery</em>
        </h1>
        <p className="mx-auto mt-2 max-w-xl text-sm text-cocoa sm:text-base">
          Browse our handcrafted designs and click any photo to enquire about a similar custom bake.
        </p>
      </div>

      {/* Filters */}
      <div className="mb-10 flex flex-wrap justify-center gap-2">
        {GALLERY_CATEGORIES.map((cat) => (
          <button
            key={cat}
            onClick={() => {
              setCategory(cat)
              setLightboxIdx(null)
            }}
            className={`cursor-pointer rounded-full border px-4 py-2 text-xs font-medium transition sm:text-sm ${
              category === cat
                ? 'border-burgundy bg-burgundy text-ivory shadow-sm'
                : 'border-blush bg-white text-chocolate hover:border-burgundy'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Masonry */}
      <div className="columns-2 gap-3 space-y-3 sm:columns-3 sm:gap-4 sm:space-y-4 lg:columns-4">
        {items.map((item, idx) => (
          <div
            key={item.id}
            className="group relative break-inside-avoid overflow-hidden rounded-2xl border border-blush bg-white shadow-xs transition hover:shadow-md"
          >
            <button
              onClick={() => setLightboxIdx(idx)}
              className="block w-full cursor-pointer text-left"
              aria-label={`View ${item.title}`}
            >
              <img
                src={item.image}
                alt={item.title}
                loading="lazy"
                className={`w-full object-cover transition duration-500 group-hover:scale-105 ${item.aspect}`}
              />
            </button>
            <div className="flex flex-col gap-2 p-3 sm:p-3.5">
              <div>
                <p className="truncate text-[10px] font-semibold tracking-wider text-rose uppercase">
                  {item.category}
                </p>
                <p className="line-clamp-2 font-serif text-base font-semibold leading-snug text-chocolate sm:text-lg">
                  {item.title}
                </p>
              </div>
              <button
                onClick={() => setEnquiryItem(item)}
                className="inline-flex cursor-pointer items-center justify-center gap-1.5 rounded-full border border-burgundy/25 bg-ivory py-1.5 text-[11px] font-medium text-burgundy transition hover:bg-burgundy hover:text-ivory sm:text-xs"
              >
                <MessageCircle className="h-3.5 w-3.5 shrink-0" />
                <span className="truncate">Enquire</span>
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Fullscreen Lightbox */}
      <AnimatePresence>
        {activeItem && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setLightboxIdx(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-chocolate/92 p-4 backdrop-blur-xs"
          >
            <button
              onClick={() => setLightboxIdx(null)}
              aria-label="Close lightbox"
              className="absolute top-5 right-5 cursor-pointer rounded-full bg-ivory/90 p-2 text-chocolate hover:bg-blush"
            >
              <X className="h-5 w-5" />
            </button>

            <button
              onClick={(e) => { e.stopPropagation(); prev() }}
              aria-label="Previous image"
              className="absolute left-4 cursor-pointer rounded-full bg-ivory/90 p-2.5 text-chocolate hover:bg-blush"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>

            <div
              className="flex max-h-[90vh] max-w-2xl flex-col items-center overflow-hidden rounded-3xl bg-ivory shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            >
              <img src={activeItem.image} alt={activeItem.title} className="max-h-[68vh] w-full object-cover" />
              <div className="flex w-full flex-col items-start justify-between gap-3 p-5 sm:flex-row sm:items-center">
                <div>
                  <p className="text-[11px] font-semibold tracking-widest text-rose uppercase">
                    {activeItem.category}
                  </p>
                  <h3 className="font-serif text-2xl font-semibold text-chocolate">{activeItem.title}</h3>
                  <p className="mt-0.5 text-xs text-cocoa">{activeItem.caption}</p>
                </div>
                <button
                  onClick={() => {
                    setLightboxIdx(null)
                    setEnquiryItem(activeItem)
                  }}
                  className="inline-flex shrink-0 cursor-pointer items-center gap-2 rounded-full bg-burgundy px-5 py-2.5 text-xs font-medium text-ivory hover:bg-burgundy-dark"
                >
                  <MessageCircle className="h-3.5 w-3.5" />
                  Enquire
                </button>
              </div>
            </div>

            <button
              onClick={(e) => { e.stopPropagation(); next() }}
              aria-label="Next image"
              className="absolute right-4 cursor-pointer rounded-full bg-ivory/90 p-2.5 text-chocolate hover:bg-blush"
            >
              <ChevronRight className="h-5 w-5" />
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      <WhatsAppPreviewModal
        isOpen={Boolean(enquiryItem)}
        onClose={() => setEnquiryItem(null)}
        title="Design Enquiry"
        message={enquiryItem ? buildGalleryEnquiryMessage(enquiryItem) : ''}
      />
    </div>
  )
}
