import { AnimatePresence, motion } from 'framer-motion'
import { ArrowLeft, ArrowRight, Check, ImagePlus, MessageCircle, X } from 'lucide-react'
import { useState } from 'react'
import CakePreviewSvg from '../components/cakeBuilder/CakePreviewSvg'
import WhatsAppPreviewModal from '../components/common/WhatsAppPreviewModal'
import { useDocumentMeta } from '../hooks/useDocumentMeta'
import { isValidPhone } from '../utils/validators'
import { buildCustomCakeMessage } from '../utils/whatsapp'

const STEP_LABELS = [
  'Occasion',
  'Shape',
  'Flavour',
  'Size',
  'Colour',
  'Personalise',
  'Details',
  'Summary',
]

const OCCASIONS = ['Birthday', 'Anniversary', 'Wedding', 'Baby Shower', 'Other']
const SHAPES = ['Round', 'Heart', 'Square', 'Bento', 'Two-tier']
const FLAVOURS = [
  'Chocolate',
  'Vanilla',
  'Strawberry',
  'Black Forest',
  'Butterscotch',
  'Red Velvet',
  'Custom Flavour',
]
const SIZES = ['250g', '500g', '1kg', '1.5kg', '2kg', 'Custom Weight']
const COLORS = [
  { name: 'Pink', hex: '#F8D8D8' },
  { name: 'White', hex: '#FFFDF9' },
  { name: 'Lavender', hex: '#E4D7F5' },
  { name: 'Chocolate', hex: '#492C28' },
  { name: 'Pistachio', hex: '#DCE5CD' },
  { name: 'Blue', hex: '#CFE2F3' },
  { name: 'Custom colour', hex: '#FBE8DF' },
]

export default function CustomCakes() {
  useDocumentMeta(
    'Custom Cake Builder',
    'Design your bespoke eggless cake in 8 simple steps and send your enquiry to S.K. Home Bakers.',
  )

  const [step, setStep] = useState(0)
  const [waModalOpen, setWaModalOpen] = useState(false)
  const [refPreview, setRefPreview] = useState(null)
  const [formError, setFormError] = useState('')

  const [form, setForm] = useState({
    occasion: 'Birthday',
    shape: 'Round',
    flavour: 'Chocolate',
    customFlavour: '',
    size: '1kg',
    customWeight: '',
    colorName: 'Pink',
    colorHex: '#F8D8D8',
    customColor: '',
    cakeMessage: '',
    designDescription: '',
    specialInstructions: '',
    hasReferenceImage: false,
    customerName: '',
    phone: '',
    preferredDate: '',
    preferredTime: '',
    fulfillment: 'Pickup',
    location: 'Mira Road',
  })

  const update = (key, value) => setForm((prev) => ({ ...prev, [key]: value }))

  const handleImagePick = (e) => {
    const file = e.target.files?.[0]
    if (!file) return
    const url = URL.createObjectURL(file)
    setRefPreview({ name: file.name, url })
    update('hasReferenceImage', true)
  }

  const clearImage = () => {
    if (refPreview?.url) URL.revokeObjectURL(refPreview.url)
    setRefPreview(null)
    update('hasReferenceImage', false)
  }

  const goNext = () => {
    if (step === 6) {
      if (!form.customerName.trim()) {
        setFormError('Please enter your name before viewing the summary.')
        return
      }
      if (form.phone && !isValidPhone(form.phone)) {
        setFormError('Please enter a valid 10-digit mobile number.')
        return
      }
    }
    setFormError('')
    setStep((s) => Math.min(STEP_LABELS.length - 1, s + 1))
  }

  const goPrev = () => {
    setFormError('')
    setStep((s) => Math.max(0, s - 1))
  }

  const chipClass = (active) =>
    `cursor-pointer rounded-2xl border px-4 py-3 text-sm font-medium transition ${
      active
        ? 'border-burgundy bg-burgundy text-ivory shadow-sm'
        : 'border-blush bg-white text-chocolate hover:border-burgundy'
    }`

  const message = buildCustomCakeMessage(form)

  return (
    <div className="bg-pistachio/25 py-10 sm:py-14">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="mb-8 text-center">
          <p className="font-script text-2xl text-burgundy">Interactive Cake Studio</p>
          <h1 className="mt-1 font-serif text-4xl font-semibold text-chocolate sm:text-5xl">
            Design Your <em className="italic text-burgundy">Dream Cake</em>
          </h1>
          <p className="mx-auto mt-2 max-w-xl text-sm text-cocoa sm:text-base">
            Personalise your eggless celebration cake step by step, preview a live sketch, and
            request a quote on WhatsApp.
          </p>
        </div>

        {/* Stepper */}
        <div className="no-scrollbar mb-8 flex gap-2 overflow-x-auto pb-2">
          {STEP_LABELS.map((label, idx) => (
            <button
              key={label}
              onClick={() => setStep(idx)}
              className={`flex shrink-0 cursor-pointer items-center gap-2 rounded-full border px-3.5 py-1.5 text-xs font-medium transition ${
                idx === step
                  ? 'border-burgundy bg-burgundy text-ivory'
                  : idx < step
                    ? 'border-burgundy/40 bg-ivory text-burgundy'
                    : 'border-blush bg-white/70 text-cocoa'
              }`}
            >
              <span className="flex h-4 w-4 items-center justify-center rounded-full bg-white/20 text-[10px]">
                {idx < step ? <Check className="h-3 w-3" /> : idx + 1}
              </span>
              {label}
            </button>
          ))}
        </div>

        <div className="grid gap-8 lg:grid-cols-12">
          {/* Live SVG Preview Column */}
          <div className="lg:col-span-5">
            <div className="sticky top-28 rounded-3xl border border-blush bg-ivory p-6 shadow-sm">
              <CakePreviewSvg
                shape={form.shape}
                colorHex={form.colorHex}
                message={form.cakeMessage}
                flavour={form.flavour === 'Custom Flavour' ? form.customFlavour : form.flavour}
              />

              <div className="mt-6 space-y-1.5 border-t border-blush/70 pt-4 text-xs text-cocoa">
                <div className="flex justify-between">
                  <span>Occasion</span>
                  <span className="font-semibold text-chocolate">{form.occasion}</span>
                </div>
                <div className="flex justify-between">
                  <span>Shape &amp; Size</span>
                  <span className="font-semibold text-chocolate">
                    {form.shape} · {form.size === 'Custom Weight' ? form.customWeight || 'Custom' : form.size}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span>Colour</span>
                  <span className="font-semibold text-chocolate">{form.colorName}</span>
                </div>
              </div>
            </div>
          </div>

          {/* Step Content Column */}
          <div className="lg:col-span-7">
            <div className="flex min-h-[400px] flex-col justify-between rounded-3xl border border-blush bg-white p-6 shadow-sm sm:p-8">
              <AnimatePresence mode="wait">
                <motion.div
                  key={step}
                  initial={{ opacity: 0, x: 16 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -16 }}
                  transition={{ duration: 0.22 }}
                >
                  <p className="text-xs font-semibold tracking-widest text-rose uppercase">
                    Step 0{step + 1} of 0{STEP_LABELS.length}
                  </p>

                  {step === 0 && (
                    <>
                      <h2 className="mt-1 font-serif text-3xl font-semibold text-chocolate">
                        What are we celebrating?
                      </h2>
                      <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-3">
                        {OCCASIONS.map((o) => (
                          <button key={o} onClick={() => update('occasion', o)} className={chipClass(form.occasion === o)}>
                            {o}
                          </button>
                        ))}
                      </div>
                    </>
                  )}

                  {step === 1 && (
                    <>
                      <h2 className="mt-1 font-serif text-3xl font-semibold text-chocolate">
                        Select your cake shape
                      </h2>
                      <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-3">
                        {SHAPES.map((s) => (
                          <button key={s} onClick={() => update('shape', s)} className={chipClass(form.shape === s)}>
                            {s}
                          </button>
                        ))}
                      </div>
                    </>
                  )}

                  {step === 2 && (
                    <>
                      <h2 className="mt-1 font-serif text-3xl font-semibold text-chocolate">
                        Choose a flavour
                      </h2>
                      <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-3">
                        {FLAVOURS.map((f) => (
                          <button key={f} onClick={() => update('flavour', f)} className={chipClass(form.flavour === f)}>
                            {f}
                          </button>
                        ))}
                      </div>
                      {form.flavour === 'Custom Flavour' && (
                        <input
                          type="text"
                          value={form.customFlavour}
                          onChange={(e) => update('customFlavour', e.target.value)}
                          placeholder="Describe your flavour idea (e.g. Mango Pistachio)"
                          className="mt-4 w-full rounded-xl border border-blush px-4 py-2.5 text-sm focus:border-burgundy focus:outline-none"
                        />
                      )}
                    </>
                  )}

                  {step === 3 && (
                    <>
                      <h2 className="mt-1 font-serif text-3xl font-semibold text-chocolate">
                        Select cake size
                      </h2>
                      <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-3">
                        {SIZES.map((sz) => (
                          <button key={sz} onClick={() => update('size', sz)} className={chipClass(form.size === sz)}>
                            {sz}
                          </button>
                        ))}
                      </div>
                      {form.size === 'Custom Weight' && (
                        <input
                          type="text"
                          value={form.customWeight}
                          onChange={(e) => update('customWeight', e.target.value)}
                          placeholder="e.g. 3kg tiered cake"
                          className="mt-4 w-full rounded-xl border border-blush px-4 py-2.5 text-sm focus:border-burgundy focus:outline-none"
                        />
                      )}
                    </>
                  )}

                  {step === 4 && (
                    <>
                      <h2 className="mt-1 font-serif text-3xl font-semibold text-chocolate">
                        Pick a colour palette
                      </h2>
                      <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-3">
                        {COLORS.map((c) => (
                          <button
                            key={c.name}
                            onClick={() => {
                              update('colorName', c.name)
                              update('colorHex', c.hex)
                            }}
                            className={`flex cursor-pointer items-center gap-3 rounded-2xl border p-3 text-left text-sm font-medium transition ${
                              form.colorName === c.name
                                ? 'border-burgundy bg-blush/35 ring-1 ring-burgundy'
                                : 'border-blush bg-white hover:border-burgundy'
                            }`}
                          >
                            <span
                              className="h-7 w-7 shrink-0 rounded-full border border-chocolate/20"
                              style={{ backgroundColor: c.hex }}
                            />
                            <span>{c.name}</span>
                          </button>
                        ))}
                      </div>
                      {form.colorName === 'Custom colour' && (
                        <input
                          type="text"
                          value={form.customColor}
                          onChange={(e) => update('customColor', e.target.value)}
                          placeholder="e.g. Dusty sage with champagne gold accents"
                          className="mt-4 w-full rounded-xl border border-blush px-4 py-2.5 text-sm focus:border-burgundy focus:outline-none"
                        />
                      )}
                    </>
                  )}

                  {step === 5 && (
                    <>
                      <h2 className="mt-1 font-serif text-3xl font-semibold text-chocolate">
                        Personalise your cake
                      </h2>
                      <div className="mt-5 space-y-4">
                        <div>
                          <label className="mb-1 block text-xs font-semibold text-chocolate">
                            Message on Cake
                          </label>
                          <input
                            type="text"
                            maxLength={35}
                            value={form.cakeMessage}
                            onChange={(e) => update('cakeMessage', e.target.value)}
                            placeholder="e.g. Happy Birthday Ananya!"
                            className="w-full rounded-xl border border-blush px-4 py-2.5 text-sm focus:border-burgundy focus:outline-none"
                          />
                        </div>
                        <div>
                          <label className="mb-1 block text-xs font-semibold text-chocolate">
                            Cake Design Description
                          </label>
                          <textarea
                            rows={2}
                            value={form.designDescription}
                            onChange={(e) => update('designDescription', e.target.value)}
                            placeholder="Vintage bows, florals, minimal pearl border..."
                            className="w-full rounded-xl border border-blush px-4 py-2.5 text-sm focus:border-burgundy focus:outline-none"
                          />
                        </div>
                        <div>
                          <label className="mb-1 block text-xs font-semibold text-chocolate">
                            Reference Image (local preview only)
                          </label>
                          {refPreview ? (
                            <div className="flex items-center gap-3 rounded-xl border border-blush bg-peach/30 p-3">
                              <img src={refPreview.url} alt="Reference preview" className="h-14 w-14 rounded-lg object-cover" />
                              <div className="min-w-0 flex-1">
                                <p className="truncate text-xs font-medium text-chocolate">{refPreview.name}</p>
                                <p className="text-[11px] text-cocoa">Not uploaded — attach manually in WhatsApp.</p>
                              </div>
                              <button onClick={clearImage} aria-label="Remove reference image" className="cursor-pointer rounded-full p-1 text-cocoa hover:bg-blush">
                                <X className="h-4 w-4" />
                              </button>
                            </div>
                          ) : (
                            <label className="flex cursor-pointer items-center justify-center gap-2 rounded-xl border border-dashed border-rose/60 bg-ivory px-4 py-4 text-xs font-medium text-burgundy hover:bg-blush/30">
                              <ImagePlus className="h-4 w-4" />
                              Select a design photo to preview locally
                              <input type="file" accept="image/*" onChange={handleImagePick} className="hidden" />
                            </label>
                          )}
                        </div>
                        <div>
                          <label className="mb-1 block text-xs font-semibold text-chocolate">
                            Special Instructions
                          </label>
                          <input
                            type="text"
                            value={form.specialInstructions}
                            onChange={(e) => update('specialInstructions', e.target.value)}
                            placeholder="Allergy notes, sweetness preference..."
                            className="w-full rounded-xl border border-blush px-4 py-2.5 text-sm focus:border-burgundy focus:outline-none"
                          />
                        </div>
                      </div>
                    </>
                  )}

                  {step === 6 && (
                    <>
                      <h2 className="mt-1 font-serif text-3xl font-semibold text-chocolate">
                        Your details
                      </h2>
                      <div className="mt-5 grid gap-4 sm:grid-cols-2">
                        <div>
                          <label className="mb-1 block text-xs font-semibold text-chocolate">Full Name *</label>
                          <input
                            type="text"
                            value={form.customerName}
                            onChange={(e) => update('customerName', e.target.value)}
                            placeholder="Your name"
                            className="w-full rounded-xl border border-blush px-4 py-2.5 text-sm focus:border-burgundy focus:outline-none"
                          />
                        </div>
                        <div>
                          <label className="mb-1 block text-xs font-semibold text-chocolate">Mobile Number</label>
                          <input
                            type="tel"
                            value={form.phone}
                            onChange={(e) => update('phone', e.target.value)}
                            placeholder="10-digit number"
                            className="w-full rounded-xl border border-blush px-4 py-2.5 text-sm focus:border-burgundy focus:outline-none"
                          />
                        </div>
                        <div>
                          <label className="mb-1 block text-xs font-semibold text-chocolate">Preferred Date</label>
                          <input
                            type="date"
                            value={form.preferredDate}
                            onChange={(e) => update('preferredDate', e.target.value)}
                            className="w-full rounded-xl border border-blush px-4 py-2.5 text-sm focus:border-burgundy focus:outline-none"
                          />
                        </div>
                        <div>
                          <label className="mb-1 block text-xs font-semibold text-chocolate">Preferred Time</label>
                          <input
                            type="text"
                            value={form.preferredTime}
                            onChange={(e) => update('preferredTime', e.target.value)}
                            placeholder="e.g. Evening 5 PM"
                            className="w-full rounded-xl border border-blush px-4 py-2.5 text-sm focus:border-burgundy focus:outline-none"
                          />
                        </div>
                        <div>
                          <label className="mb-1 block text-xs font-semibold text-chocolate">Delivery or Pickup</label>
                          <select
                            value={form.fulfillment}
                            onChange={(e) => update('fulfillment', e.target.value)}
                            className="w-full rounded-xl border border-blush bg-white px-4 py-2.5 text-sm focus:border-burgundy focus:outline-none"
                          >
                            <option value="Pickup">Pickup (Mira Road)</option>
                            <option value="Delivery">Delivery Enquiry</option>
                          </select>
                        </div>
                        <div>
                          <label className="mb-1 block text-xs font-semibold text-chocolate">Location / Area</label>
                          <input
                            type="text"
                            value={form.location}
                            onChange={(e) => update('location', e.target.value)}
                            placeholder="e.g. Mira Road East"
                            className="w-full rounded-xl border border-blush px-4 py-2.5 text-sm focus:border-burgundy focus:outline-none"
                          />
                        </div>
                      </div>
                      {formError && <p className="mt-3 text-xs font-medium text-burgundy">{formError}</p>}
                    </>
                  )}

                  {step === 7 && (
                    <>
                      <h2 className="mt-1 font-serif text-3xl font-semibold text-chocolate">
                        Your Custom Cake Summary
                      </h2>
                      <div className="mt-5 grid gap-3 rounded-2xl border border-blush bg-ivory p-5 text-sm sm:grid-cols-2">
                        <p><span className="text-cocoa">Occasion:</span> <strong>{form.occasion}</strong></p>
                        <p><span className="text-cocoa">Shape:</span> <strong>{form.shape}</strong></p>
                        <p>
                          <span className="text-cocoa">Flavour:</span>{' '}
                          <strong>{form.flavour === 'Custom Flavour' ? form.customFlavour || 'Custom' : form.flavour}</strong>
                        </p>
                        <p>
                          <span className="text-cocoa">Size:</span>{' '}
                          <strong>{form.size === 'Custom Weight' ? form.customWeight || 'Custom' : form.size}</strong>
                        </p>
                        <p><span className="text-cocoa">Colour:</span> <strong>{form.colorName}</strong></p>
                        <p><span className="text-cocoa">Date:</span> <strong>{form.preferredDate || 'To be decided'}</strong></p>
                        {form.cakeMessage && (
                          <p className="sm:col-span-2">
                            <span className="text-cocoa">Cake Message:</span>{' '}
                            <strong className="font-script text-lg text-burgundy">&ldquo;{form.cakeMessage}&rdquo;</strong>
                          </p>
                        )}
                      </div>

                      {form.hasReferenceImage && (
                        <p className="mt-4 rounded-xl bg-peach/70 px-4 py-2.5 text-xs text-chocolate">
                          Reminder: Your selected reference image is previewed only on this device
                          and is <strong>not uploaded to a server</strong>. Please attach it manually
                          inside WhatsApp after opening the chat.
                        </p>
                      )}

                      <button
                        onClick={() => setWaModalOpen(true)}
                        className="mt-5 inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-full bg-burgundy py-3.5 text-sm font-medium text-ivory shadow-sm transition hover:bg-burgundy-dark"
                      >
                        <MessageCircle className="h-4 w-4" />
                        Request a Quote on WhatsApp
                      </button>
                    </>
                  )}
                </motion.div>
              </AnimatePresence>

              {/* Step Footer Nav */}
              <div className="mt-8 flex items-center justify-between border-t border-blush/70 pt-5">
                <button
                  onClick={goPrev}
                  disabled={step === 0}
                  className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-blush px-5 py-2 text-sm font-medium text-chocolate transition hover:border-burgundy disabled:cursor-not-allowed disabled:opacity-40"
                >
                  <ArrowLeft className="h-4 w-4" />
                  Back
                </button>
                {step < STEP_LABELS.length - 1 && (
                  <button
                    onClick={goNext}
                    className="inline-flex cursor-pointer items-center gap-1.5 rounded-full bg-burgundy px-6 py-2 text-sm font-medium text-ivory transition hover:bg-burgundy-dark"
                  >
                    Next Step
                    <ArrowRight className="h-4 w-4" />
                  </button>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>

      <WhatsAppPreviewModal
        isOpen={waModalOpen}
        onClose={() => setWaModalOpen(false)}
        title="Custom Cake Quote Request"
        message={message}
        note={
          form.hasReferenceImage
            ? 'Please remember to attach your chosen reference image manually inside WhatsApp.'
            : undefined
        }
      />
    </div>
  )
}
