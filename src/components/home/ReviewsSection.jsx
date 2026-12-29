import { Star } from 'lucide-react'
import 'swiper/css'
import 'swiper/css/pagination'
import { Autoplay, Pagination } from 'swiper/modules'
import { Swiper, SwiperSlide } from 'swiper/react'
import { businessConfig } from '../../config/businessConfig'
import { ILLUSTRATIVE_REVIEWS } from '../../data/faqs'

export default function ReviewsSection() {
  if (businessConfig.reviewsMode === 'hidden') return null

  return (
    <section className="border-y border-blush/60 bg-blush/30 py-16 sm:py-20">
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <div className="mb-10 text-center">
          <p className="font-script text-2xl text-burgundy">Handwritten Notes</p>
          <h2 className="mt-1 font-serif text-3xl font-semibold text-chocolate sm:text-4xl">
            Kind words from celebrations
          </h2>
          {businessConfig.reviewsMode === 'illustrative' && (
            <p className="mx-auto mt-2 max-w-md rounded-full border border-rose/30 bg-ivory/80 px-4 py-1 text-[11px] font-medium text-cocoa">
              Illustrative demo placeholders — replace with genuine customer reviews before launch.
            </p>
          )}
        </div>

        <Swiper
          modules={[Pagination, Autoplay]}
          spaceBetween={24}
          slidesPerView={1}
          breakpoints={{ 768: { slidesPerView: 2 } }}
          pagination={{ clickable: true }}
          autoplay={{ delay: 5500, disableOnInteraction: true }}
          className="bakery-swiper pb-12"
        >
          {ILLUSTRATIVE_REVIEWS.map((review) => (
            <SwiperSlide key={review.id}>
              <article className="paper-surface flex h-full min-h-[210px] flex-col justify-between rounded-2xl border border-blush p-7 shadow-sm">
                <div>
                  <div className="flex items-center gap-1 text-burgundy">
                    {Array.from({ length: review.rating }).map((_, idx) => (
                      <Star key={idx} className="h-3.5 w-3.5 fill-burgundy" />
                    ))}
                  </div>
                  <p className="mt-4 font-serif text-xl italic leading-relaxed text-chocolate">
                    &ldquo;{review.quote}&rdquo;
                  </p>
                </div>
                <div className="mt-5 flex items-center justify-between border-t border-blush/60 pt-3">
                  <span className="font-script text-xl text-burgundy">{review.name}</span>
                  <span className="text-[11px] font-medium tracking-wider text-cocoa uppercase">
                    {review.occasion}
                  </span>
                </div>
              </article>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </section>
  )
}
