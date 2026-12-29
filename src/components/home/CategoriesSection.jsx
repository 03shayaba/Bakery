import { motion } from 'framer-motion'
import { useNavigate } from 'react-router-dom'
import { CATEGORIES } from '../../data/categories'

export default function CategoriesSection() {
  const navigate = useNavigate()

  return (
    <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
      <div className="mb-10 flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <p className="font-script text-2xl text-rose">Browse our counter</p>
          <h2 className="mt-1 font-serif text-3xl font-semibold text-chocolate sm:text-4xl lg:text-5xl">
            What are you craving <em className="italic text-burgundy">today?</em>
          </h2>
        </div>
        <p className="max-w-xs text-sm text-cocoa">
          Scroll through our handcrafted eggless collections and pick your favourite.
        </p>
      </div>

      {/* Centered Responsive Organic Collection */}
      <div className="no-scrollbar -mx-4 flex snap-x gap-5 overflow-x-auto px-4 pb-4 sm:mx-0 sm:grid sm:grid-cols-3 sm:gap-7 sm:overflow-visible sm:px-0 lg:grid-cols-6">
        {CATEGORIES.map((category, idx) => (
          <motion.button
            key={category.id}
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ delay: idx * 0.04, duration: 0.4 }}
            onClick={() => navigate(`/menu?category=${encodeURIComponent(category.slug)}`)}
            className="group flex w-32 shrink-0 cursor-pointer snap-start flex-col items-center text-center sm:w-auto"
          >
            <div className="relative h-28 w-28 overflow-hidden rounded-full border-2 border-blush bg-peach/40 p-1.5 shadow-sm transition duration-300 group-hover:-translate-y-1 group-hover:border-burgundy sm:h-32 sm:w-32">
              <img
                src={category.image}
                alt={category.name}
                loading="lazy"
                className="h-full w-full rounded-full object-cover transition duration-500 group-hover:scale-108"
              />
            </div>
            <span className="mt-3 font-serif text-lg font-semibold text-chocolate transition group-hover:text-burgundy">
              {category.shortName}
            </span>
          </motion.button>
        ))}
      </div>
    </section>
  )
}
