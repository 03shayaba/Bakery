import { useNavigate } from 'react-router-dom'
import { OCCASIONS } from '../../data/occasions'

export default function OccasionsSection() {
  const navigate = useNavigate()

  return (
    <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-22 lg:px-8">
      <div className="mb-10 text-center">
        <p className="font-script text-2xl text-rose">Every milestone counts</p>
        <h2 className="mt-1 font-serif text-3xl font-semibold text-chocolate sm:text-4xl lg:text-5xl">
          Shop by <em className="italic text-burgundy">occasion</em>
        </h2>
      </div>

      {/* Editorial Asymmetric Collage */}
      <div className="grid auto-rows-[155px] grid-cols-2 gap-3 sm:auto-rows-[200px] sm:gap-4 md:grid-cols-4 md:gap-5">
        {OCCASIONS.map((occ) => (
          <button
            key={occ.id}
            onClick={() => navigate(`/menu?occasion=${encodeURIComponent(occ.name)}`)}
            className={`group relative cursor-pointer overflow-hidden rounded-2xl border border-blush text-left shadow-xs ${occ.span}`}
          >
            <img
              src={occ.image}
              alt={`${occ.name} cakes`}
              loading="lazy"
              className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-chocolate/80 via-chocolate/25 to-transparent" />
            <div className="absolute right-0 bottom-0 left-0 p-3.5 sm:p-5">
              <p className="font-serif text-lg font-semibold leading-tight text-ivory sm:text-2xl">
                {occ.name}
              </p>
              <p className="mt-0.5 line-clamp-1 text-[11px] text-blush/95 sm:text-xs">{occ.tagline}</p>
            </div>
          </button>
        ))}
      </div>
    </section>
  )
}
