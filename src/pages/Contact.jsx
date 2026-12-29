import { Instagram, MapPin, MessageCircle } from 'lucide-react'
import { useState } from 'react'
import { useForm } from 'react-hook-form'
import WhatsAppPreviewModal from '../components/common/WhatsAppPreviewModal'
import { businessConfig } from '../config/businessConfig'
import { useDocumentMeta } from '../hooks/useDocumentMeta'

export default function Contact() {
  useDocumentMeta('Contact & Enquiry', `Reach ${businessConfig.brandName} in Mira Road for custom cakes, gifting hampers, and celebration enquiries.`)

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm()
  const [waMessage, setWaMessage] = useState('')
  const [modalOpen, setModalOpen] = useState(false)

  const onSubmit = (data) => {
    const lines = [
      `Hello ${businessConfig.brandName},`,
      '',
      `Name: ${data.fullName}`,
      `Phone: ${data.phone}`,
      data.email ? `Email: ${data.email}` : null,
      `Enquiry Type: ${data.enquiryType}`,
      data.preferredDate ? `Preferred Date: ${data.preferredDate}` : null,
      '',
      'Message:',
      data.message,
    ].filter((l) => l !== null)
    setWaMessage(lines.join('\n'))
    setModalOpen(true)
  }

  return (
    <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
      <div className="mb-12 text-center">
        <p className="font-script text-2xl text-rose">Let&apos;s plan something sweet</p>
        <h1 className="mt-1 font-serif text-4xl font-semibold text-chocolate sm:text-5xl">
          Contact &amp; <em className="italic text-burgundy">Enquiries</em>
        </h1>
        <p className="mx-auto mt-2 max-w-xl text-sm text-cocoa sm:text-base">
          Share your celebration details below to generate a ready-to-send WhatsApp enquiry message.
        </p>
      </div>

      <div className="grid gap-10 lg:grid-cols-12">
        {/* Info Card */}
        <div className="space-y-6 lg:col-span-5">
          <div className="rounded-3xl border border-blush bg-blush/35 p-7">
            <h2 className="font-serif text-3xl font-semibold text-chocolate">
              {businessConfig.brandName}
            </h2>
            <p className="font-script text-xl text-burgundy">
              Home bakery by {businessConfig.ownerName}
            </p>

            <div className="mt-6 space-y-4 text-sm text-chocolate">
              <div className="flex items-start gap-3">
                <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-burgundy" />
                <div>
                  <p className="font-semibold">Location</p>
                  <p className="text-cocoa">{businessConfig.locationShort}</p>
                  <p className="mt-0.5 text-xs text-cocoa">
                    (Exact pickup details shared privately upon order confirmation.)
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Instagram className="mt-0.5 h-5 w-5 shrink-0 text-burgundy" />
                <div>
                  <p className="font-semibold">Instagram</p>
                  <a
                    href={businessConfig.instagramUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-burgundy hover:underline"
                  >
                    {businessConfig.instagramHandle}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <MessageCircle className="mt-0.5 h-5 w-5 shrink-0 text-burgundy" />
                <div>
                  <p className="font-semibold">Ordering &amp; Hours</p>
                  <p className="text-cocoa">{businessConfig.hoursNote}</p>
                </div>
              </div>
            </div>

            <p className="mt-6 rounded-xl bg-ivory/80 p-3.5 text-xs leading-relaxed text-cocoa">
              {businessConfig.serviceAreaNote}
            </p>
          </div>
        </div>

        {/* Form */}
        <div className="lg:col-span-7">
          <form
            onSubmit={handleSubmit(onSubmit)}
            className="rounded-3xl border border-blush bg-white p-7 shadow-sm sm:p-9"
          >
            <h2 className="font-serif text-2xl font-semibold text-chocolate">
              Prepare Your Enquiry
            </h2>
            <p className="mt-1 text-xs text-cocoa">
              Submitting creates a formatted WhatsApp preview—no data is stored on any server.
            </p>

            <div className="mt-6 grid gap-4 sm:grid-cols-2">
              <div>
                <label className="mb-1 block text-xs font-semibold text-chocolate">Full Name *</label>
                <input
                  {...register('fullName', { required: 'Please enter your name' })}
                  placeholder="Your full name"
                  className="w-full rounded-xl border border-blush px-4 py-2.5 text-sm focus:border-burgundy focus:outline-none"
                />
                {errors.fullName && <p className="mt-1 text-xs text-burgundy">{errors.fullName.message}</p>}
              </div>

              <div>
                <label className="mb-1 block text-xs font-semibold text-chocolate">Phone Number *</label>
                <input
                  type="tel"
                  {...register('phone', {
                    required: 'Please enter your mobile number',
                    pattern: { value: /^[0-9+\s-]{10,15}$/, message: 'Enter a valid 10-digit number' },
                  })}
                  placeholder="10-digit mobile number"
                  className="w-full rounded-xl border border-blush px-4 py-2.5 text-sm focus:border-burgundy focus:outline-none"
                />
                {errors.phone && <p className="mt-1 text-xs text-burgundy">{errors.phone.message}</p>}
              </div>

              <div>
                <label className="mb-1 block text-xs font-semibold text-chocolate">Email (optional)</label>
                <input
                  type="email"
                  {...register('email')}
                  placeholder="you@example.com"
                  className="w-full rounded-xl border border-blush px-4 py-2.5 text-sm focus:border-burgundy focus:outline-none"
                />
              </div>

              <div>
                <label className="mb-1 block text-xs font-semibold text-chocolate">Enquiry Type</label>
                <select
                  {...register('enquiryType')}
                  className="w-full rounded-xl border border-blush bg-white px-4 py-2.5 text-sm focus:border-burgundy focus:outline-none"
                >
                  <option value="Custom Cake">Custom Cake</option>
                  <option value="Birthday / Anniversary Cake">Birthday / Anniversary Cake</option>
                  <option value="Bento / Cupcakes / Brownies">Bento / Cupcakes / Brownies</option>
                  <option value="Corporate / Event Gifting">Corporate / Event Gifting</option>
                  <option value="General Question">General Question</option>
                </select>
              </div>

              <div className="sm:col-span-2">
                <label className="mb-1 block text-xs font-semibold text-chocolate">Preferred Date</label>
                <input
                  type="date"
                  {...register('preferredDate')}
                  className="w-full rounded-xl border border-blush px-4 py-2.5 text-sm focus:border-burgundy focus:outline-none"
                />
              </div>

              <div className="sm:col-span-2">
                <label className="mb-1 block text-xs font-semibold text-chocolate">Message *</label>
                <textarea
                  rows={4}
                  {...register('message', { required: 'Please share a few details about your enquiry' })}
                  placeholder="Tell us about your flavour, size, design idea, or question..."
                  className="w-full rounded-xl border border-blush px-4 py-2.5 text-sm focus:border-burgundy focus:outline-none"
                />
                {errors.message && <p className="mt-1 text-xs text-burgundy">{errors.message.message}</p>}
              </div>
            </div>

            <button
              type="submit"
              className="mt-6 inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-full bg-burgundy py-3.5 text-sm font-medium text-ivory shadow-sm transition hover:bg-burgundy-dark"
            >
              <MessageCircle className="h-4 w-4" />
              Preview WhatsApp Enquiry
            </button>
          </form>
        </div>
      </div>

      <WhatsAppPreviewModal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        title="Ready to Send Enquiry"
        message={waMessage}
      />
    </div>
  )
}
