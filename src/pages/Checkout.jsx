import { MessageCircle } from 'lucide-react'
import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { Link } from 'react-router-dom'
import WhatsAppPreviewModal from '../components/common/WhatsAppPreviewModal'
import { useCart } from '../context/CartContext'
import { useDocumentMeta } from '../hooks/useDocumentMeta'
import { buildCartEnquiryMessage, formatINR } from '../utils/whatsapp'

export default function Checkout() {
  useDocumentMeta('Order Enquiry Checkout')
  const { items, subtotal } = useCart()
  const {
    register,
    handleSubmit,
    watch,
    formState: { errors },
  } = useForm({ defaultValues: { fulfillment: 'Pickup' } })

  const [waMessage, setWaMessage] = useState('')
  const [modalOpen, setModalOpen] = useState(false)
  const fulfillment = watch('fulfillment')

  const onSubmit = (customer) => {
    const message = buildCartEnquiryMessage({
      items,
      customer,
      estimatedTotal: subtotal,
    })
    setWaMessage(message)
    setModalOpen(true)
  }

  if (items.length === 0) {
    return (
      <div className="mx-auto max-w-xl px-4 py-24 text-center">
        <h1 className="font-serif text-4xl font-semibold text-chocolate">Nothing to enquire yet</h1>
        <p className="mt-2 text-sm text-cocoa">Add items from the menu to generate an order enquiry.</p>
        <Link
          to="/menu"
          className="mt-6 inline-flex rounded-full bg-burgundy px-7 py-3 text-sm font-medium text-ivory"
        >
          Browse Our Menu
        </Link>
      </div>
    )
  }

  return (
    <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8">
      <div className="mb-8">
        <p className="font-script text-2xl text-rose">Guest Enquiry</p>
        <h1 className="font-serif text-4xl font-semibold text-chocolate sm:text-5xl">
          Enquire on WhatsApp
        </h1>
        <p className="mt-2 text-sm text-cocoa">
          No account or online payment required. Review your details below to send your order request directly.
        </p>
      </div>

      <form onSubmit={handleSubmit(onSubmit)} className="grid gap-10 lg:grid-cols-12">
        <div className="rounded-3xl border border-blush bg-white p-6 shadow-xs sm:p-8 lg:col-span-7">
          <h2 className="font-serif text-2xl font-semibold text-chocolate">Your Information</h2>
          <div className="mt-5 grid gap-4 sm:grid-cols-2">
            <div>
              <label className="mb-1 block text-xs font-semibold text-chocolate">Full Name *</label>
              <input
                {...register('fullName', { required: 'Name is required' })}
                placeholder="Your full name"
                className="w-full rounded-xl border border-blush px-4 py-2.5 text-sm focus:border-burgundy focus:outline-none"
              />
              {errors.fullName && <p className="mt-1 text-xs text-burgundy">{errors.fullName.message}</p>}
            </div>

            <div>
              <label className="mb-1 block text-xs font-semibold text-chocolate">Mobile Number *</label>
              <input
                type="tel"
                {...register('phone', {
                  required: 'Mobile number is required',
                  pattern: { value: /^[0-9+\s-]{10,15}$/, message: 'Enter a valid number' },
                })}
                placeholder="10-digit number"
                className="w-full rounded-xl border border-blush px-4 py-2.5 text-sm focus:border-burgundy focus:outline-none"
              />
              {errors.phone && <p className="mt-1 text-xs text-burgundy">{errors.phone.message}</p>}
            </div>

            <div>
              <label className="mb-1 block text-xs font-semibold text-chocolate">Delivery or Pickup</label>
              <select
                {...register('fulfillment')}
                className="w-full rounded-xl border border-blush bg-white px-4 py-2.5 text-sm focus:border-burgundy focus:outline-none"
              >
                <option value="Pickup">Pickup (Mira Road)</option>
                <option value="Delivery">Delivery Enquiry</option>
              </select>
            </div>

            <div>
              <label className="mb-1 block text-xs font-semibold text-chocolate">Preferred Date</label>
              <input
                type="date"
                {...register('preferredDate')}
                className="w-full rounded-xl border border-blush px-4 py-2.5 text-sm focus:border-burgundy focus:outline-none"
              />
            </div>

            <div>
              <label className="mb-1 block text-xs font-semibold text-chocolate">Preferred Time</label>
              <input
                {...register('preferredTime')}
                placeholder="e.g. 4:00 PM – 6:00 PM"
                className="w-full rounded-xl border border-blush px-4 py-2.5 text-sm focus:border-burgundy focus:outline-none"
              />
            </div>

            {fulfillment === 'Delivery' && (
              <div className="sm:col-span-2">
                <label className="mb-1 block text-xs font-semibold text-chocolate">
                  Delivery Area / Address
                </label>
                <input
                  {...register('address')}
                  placeholder="Area, landmark, building name..."
                  className="w-full rounded-xl border border-blush px-4 py-2.5 text-sm focus:border-burgundy focus:outline-none"
                />
              </div>
            )}

            <div className="sm:col-span-2">
              <label className="mb-1 block text-xs font-semibold text-chocolate">
                Additional Instructions
              </label>
              <textarea
                rows={3}
                {...register('notes')}
                placeholder="Custom ribbon colour, dietary notes, surprise instructions..."
                className="w-full rounded-xl border border-blush px-4 py-2.5 text-sm focus:border-burgundy focus:outline-none"
              />
            </div>
          </div>
        </div>

        <aside className="lg:col-span-5">
          <div className="sticky top-28 rounded-3xl border border-blush bg-peach/45 p-6 shadow-xs">
            <h2 className="font-serif text-2xl font-semibold text-chocolate">Order Summary</h2>
            <ul className="mt-4 divide-y divide-blush/80 text-sm">
              {items.map((item) => (
                <li key={item.key} className="flex items-start justify-between gap-3 py-3">
                  <div>
                    <p className="font-semibold text-chocolate">{item.name}</p>
                    <p className="text-xs text-cocoa">
                      {[item.weight, item.flavour, `Qty ${item.qty}`].filter(Boolean).join(' · ')}
                    </p>
                    {item.cakeMessage && (
                      <p className="font-script text-sm text-burgundy">&ldquo;{item.cakeMessage}&rdquo;</p>
                    )}
                  </div>
                  <span className="shrink-0 font-semibold text-burgundy">
                    {formatINR(item.unitPrice * item.qty)}
                  </span>
                </li>
              ))}
            </ul>

            <div className="mt-4 flex items-baseline justify-between border-t border-blush pt-4">
              <span className="text-sm font-medium text-chocolate">Estimated Total</span>
              <span className="font-serif text-3xl font-bold text-burgundy">
                {formatINR(subtotal)}
              </span>
            </div>
            <p className="mt-1 text-[11px] text-cocoa">
              No online payment is charged. Final pricing, availability, and delivery terms are confirmed on WhatsApp.
            </p>

            <button
              type="submit"
              className="mt-5 inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-full bg-burgundy py-3.5 text-sm font-medium text-ivory shadow-sm transition hover:bg-burgundy-dark"
            >
              <MessageCircle className="h-4 w-4" />
              Enquire on WhatsApp
            </button>
          </div>
        </aside>
      </form>

      <WhatsAppPreviewModal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        title="WhatsApp Order Enquiry"
        message={waMessage}
      />
    </div>
  )
}
