import { Instagram } from 'lucide-react'
import { Link } from 'react-router-dom'
import { businessConfig } from '../../config/businessConfig'
import { GALLERY_ITEMS } from '../../data/gallery'

export default function BakeryDiarySection() {
  const preview = GALLERY_ITEMS.slice(0, 7)

  return (
    <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-22 lg:px-8">
      <div className="mb-10 flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <p className="font-script text-2xl text-rose">From the studio table</p>
          <h2 className="mt-1 font-serif text-3xl font-semibold text-chocolate sm:text-4xl lg:text-5xl">
            The Bakery <em className="italic text-burgundy">Diary</em>
          </h2>
          <p className="mt-2 text-xs text-cocoa">
            Curated local lookbook preview — follow us on Instagram for fresh daily stories.
          </p>
        </div>

        <a
          href={businessConfig.instagramUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 rounded-full border border-burgundy/30 bg-white px-5 py-2.5 text-sm font-medium text-burgundy transition hover:border-burgundy hover:bg-burgundy hover:text-ivory"
        >
          <Instagram className="h-4 w-4" />
          Follow {businessConfig.instagramHandle}
        </a>
      </div>

      {/* Masonry-style grid */}
      <div className="columns-2 gap-3 space-y-3 sm:columns-3 sm:gap-4 sm:space-y-4 lg:columns-4">
        {preview.map((item) => (
          <Link
            key={item.id}
            to="/gallery"
            className="group relative block break-inside-avoid overflow-hidden rounded-2xl border border-blush bg-white shadow-xs"
          >
            <img
              src={item.image}
              alt={item.title}
              loading="lazy"
              className={`w-full object-cover transition duration-500 group-hover:scale-105 ${item.aspect}`}
            />
            <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-chocolate/80 via-chocolate/30 to-transparent p-3 transition sm:p-3.5 sm:opacity-0 sm:group-hover:opacity-100">
              <p className="line-clamp-1 font-serif text-xs font-semibold text-ivory sm:text-sm">
                {item.title}
              </p>
            </div>
          </Link>
        ))}
      </div>
    </section>
  )
}
