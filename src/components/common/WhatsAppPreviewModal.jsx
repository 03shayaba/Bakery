import { AnimatePresence, motion } from 'framer-motion'
import { Check, Copy, ExternalLink, MessageCircle, X } from 'lucide-react'
import { useState } from 'react'
import toast from 'react-hot-toast'
import { buildWhatsAppUrl, hasConfiguredWhatsAppNumber } from '../../utils/whatsapp'

/**
 * Displays a transparent enquiry message preview with Copy & WhatsApp handoff.
 * Used whenever the business WhatsApp number is not yet configured or when users
 * want to inspect the message before launching WhatsApp.
 */
export default function WhatsAppPreviewModal({ isOpen, onClose, title = 'WhatsApp Enquiry Preview', message = '', note }) {
  const [copied, setCopied] = useState(false)
  const hasNumber = hasConfiguredWhatsAppNumber()

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(message)
      setCopied(true)
      toast.success('Enquiry message copied!')
      setTimeout(() => setCopied(false), 2000)
    } catch {
      toast.error('Please select and copy the text manually.')
    }
  }

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-chocolate/50 backdrop-blur-xs"
          />
          <motion.div
            initial={{ opacity: 0, y: 18, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.98 }}
            className="relative z-10 w-full max-w-lg rounded-2xl border border-blush bg-ivory p-6 shadow-2xl"
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="text-xs font-semibold uppercase tracking-widest text-rose">
                  Enquiry Handoff
                </p>
                <h3 className="mt-1 font-serif text-2xl font-semibold text-chocolate">
                  {title}
                </h3>
              </div>
              <button
                onClick={onClose}
                aria-label="Close modal"
                className="cursor-pointer rounded-full p-1.5 text-cocoa transition hover:bg-blush/60 hover:text-burgundy"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {!hasNumber && (
              <p className="mt-3 rounded-xl border border-rose/30 bg-peach/70 px-3.5 py-2.5 text-xs leading-relaxed text-chocolate">
                Demo mode: The bakery&apos;s WhatsApp number is not yet configured in{' '}
                <code className="font-semibold text-burgundy">businessConfig.js</code>. Copy your
                formatted message below or open WhatsApp Share to choose the contact manually.
              </p>
            )}

            {note && (
              <p className="mt-3 rounded-xl bg-pistachio/60 px-3.5 py-2.5 text-xs leading-relaxed text-chocolate">
                {note}
              </p>
            )}

            <pre className="mt-4 max-h-64 overflow-y-auto whitespace-pre-wrap rounded-xl border border-chocolate/10 bg-white p-4 font-sans text-xs leading-relaxed text-chocolate">
              {message}
            </pre>

            <div className="mt-5 flex flex-wrap items-center gap-3">
              <button
                onClick={handleCopy}
                className="inline-flex flex-1 cursor-pointer items-center justify-center gap-2 rounded-full border border-chocolate/20 bg-white px-5 py-2.5 text-sm font-medium text-chocolate transition hover:border-burgundy hover:text-burgundy"
              >
                {copied ? <Check className="h-4 w-4 text-emerald-700" /> : <Copy className="h-4 w-4" />}
                {copied ? 'Copied' : 'Copy Message'}
              </button>
              <a
                href={buildWhatsAppUrl(message)}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex flex-1 items-center justify-center gap-2 rounded-full bg-burgundy px-5 py-2.5 text-sm font-medium text-white shadow-sm transition hover:bg-burgundy-dark"
              >
                <MessageCircle className="h-4 w-4" />
                Open WhatsApp
                <ExternalLink className="h-3.5 w-3.5 opacity-80" />
              </a>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  )
}
