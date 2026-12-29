import { ArrowRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import { HERO_FEATURE_IMAGES } from '../../data/categories'
import { SparkleDoodle } from '../common/BakeryIllustrations'

const STEPS = [
  { num: '01', title: 'Choose your flavour', desc: 'From rich chocolate ganache to strawberry cream.' },
  { num: '02', title: 'Select your size', desc: 'Petite bento cakes up to grand tiered centrepieces.' },
  { num: '03', title: 'Share your design', desc: 'Pick colours, cake message, and optional reference notes.' },
  { num: '04', title: 'Plan your celebration', desc: 'Send your preview on WhatsApp to confirm availability.' },
]

export default function CustomCakeExperience() {
  return (
    <section className="relative overflow-hidden bg-pistachio/65 py-16 sm:py-22">
      <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
        {/* Left Image */}
        <div className="relative lg:col-span-6">
          <div className="relative mx-auto max-w-lg overflow-hidden rounded-[2rem] border-4 border-ivory bg-white shadow-lg">
            <img
              src={HERO_FEATURE_IMAGES.vintage}
              alt="Custom piped blush celebration cake"
              loading="lazy"
              className="aspect-[4/5] w-full object-cover"
            />
          </div>
          <SparkleDoodle className="pointer-events-none absolute -bottom-4 -left-3 h-9 w-9 text-burgundy/60" />
        </div>

        {/* Right Content */}
        <div className="lg:col-span-6">
          <p className="font-script text-2xl text-burgundy">Bespoke Patisserie</p>
          <h2 className="mt-1 font-serif text-4xl font-semibold leading-[1.08] text-chocolate sm:text-5xl">
            You dream it.
            <br />
            <em className="italic text-burgundy">We bake it.</em>
          </h2>
          <p className="mt-4 max-w-lg text-base leading-relaxed text-cocoa">
            Planning a birthday, anniversary, baby shower, or intimate surprise? Use our
            interactive Custom Cake Builder to sketch your idea and send a personalised enquiry.
          </p>

          <div className="mt-8 grid gap-4 sm:grid-cols-2">
            {STEPS.map((step) => (
              <div
                key={step.num}
                className="rounded-2xl border border-burgundy/15 bg-ivory/80 p-4 backdrop-blur-xs"
              >
                <span className="font-serif text-2xl font-bold text-rose">{step.num}</span>
                <h3 className="mt-1 font-serif text-lg font-semibold text-chocolate">
                  {step.title}
                </h3>
                <p className="mt-0.5 text-xs leading-relaxed text-cocoa">{step.desc}</p>
              </div>
            ))}
          </div>

          <Link
            to="/custom-cakes"
            className="mt-8 inline-flex items-center gap-2 rounded-full bg-burgundy px-7 py-3.5 text-sm font-medium text-ivory shadow-sm transition hover:bg-burgundy-dark"
          >
            Create My Cake
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </section>
  )
}
