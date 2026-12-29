import { AnimatePresence, motion } from 'framer-motion'
import { ChevronDown } from 'lucide-react'
import { useState } from 'react'
import { FAQS } from '../../data/faqs'

export default function FaqSection() {
  const [openId, setOpenId] = useState(FAQS[0].id)

  return (
    <section className="mx-auto max-w-3xl px-4 py-16 sm:px-6 sm:py-22 lg:px-8">
      <div className="mb-10 text-center">
        <p className="font-script text-2xl text-rose">Good to know</p>
        <h2 className="mt-1 font-serif text-3xl font-semibold text-chocolate sm:text-4xl lg:text-5xl">
          Frequently asked <em className="italic text-burgundy">questions</em>
        </h2>
      </div>

      <div className="divide-y divide-blush rounded-3xl border border-blush bg-white/80 px-6 shadow-xs sm:px-8">
        {FAQS.map((faq) => {
          const isOpen = openId === faq.id
          return (
            <div key={faq.id} className="py-5">
              <button
                onClick={() => setOpenId(isOpen ? null : faq.id)}
                aria-expanded={isOpen}
                className="flex w-full cursor-pointer items-center justify-between gap-4 text-left"
              >
                <span className="font-serif text-xl font-semibold text-chocolate">
                  {faq.question}
                </span>
                <ChevronDown
                  className={`h-5 w-5 shrink-0 text-burgundy transition-transform duration-300 ${
                    isOpen ? 'rotate-180' : ''
                  }`}
                />
              </button>

              <AnimatePresence initial={false}>
                {isOpen && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.25 }}
                    className="overflow-hidden"
                  >
                    <p className="pt-3 pr-6 text-sm leading-relaxed text-cocoa">{faq.answer}</p>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          )
        })}
      </div>
    </section>
  )
}
