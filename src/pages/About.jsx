import { ArrowRight, Sparkles } from 'lucide-react'
import { Link } from 'react-router-dom'
import aboutBaking from '../assets/images/about-baking.jpg'
import catCupcakes from '../assets/images/cat-cupcakes.jpg'
import heroVintageCake from '../assets/images/hero-vintage-cake.jpg'
import { TwinCherries, WhiskIllustration } from '../components/common/BakeryIllustrations'
import { businessConfig } from '../config/businessConfig'
import { useDocumentMeta } from '../hooks/useDocumentMeta'

export default function About() {
  useDocumentMeta('Our Story', `Meet ${businessConfig.ownerName} and discover the handcrafted eggless philosophy behind ${businessConfig.brandName}.`)

  return (
    <div className="overflow-hidden">
      {/* Editorial Hero */}
      <section className="border-b border-blush/70 bg-peach/45 py-16 sm:py-22">
        <div className="mx-auto max-w-5xl px-4 text-center sm:px-6 lg:px-8">
          <p className="font-script text-3xl text-burgundy">Our Story</p>
          <h1 className="mt-2 font-serif text-5xl font-semibold leading-tight text-chocolate sm:text-6xl">
            Every bake has a <em className="italic text-burgundy">little story.</em>
          </h1>
          <p className="mx-auto mt-5 max-w-2xl text-base leading-relaxed text-cocoa sm:text-lg">
            Welcome to {businessConfig.brandName} — a warm, small-batch home bakery in Mira Road
            where every eggless sponge, swirl of buttercream, and ribboned box is crafted by hand.
          </p>
        </div>
      </section>

      {/* Meet Khushboo */}
      <section className="mx-auto grid max-w-6xl items-center gap-12 px-4 py-16 sm:px-6 sm:py-22 lg:grid-cols-12 lg:px-8">
        <div className="lg:col-span-6">
          <div className="relative mx-auto max-w-md -rotate-2 rounded-sm bg-white p-3.5 pb-12 shadow-xl ring-1 ring-chocolate/10">
            <img
              src={aboutBaking}
              alt="Hands piping buttercream frosting onto a handcrafted cake"
              className="aspect-[4/5] w-full object-cover"
            />
            <p className="mt-3 text-center font-script text-2xl text-burgundy">
              Piped fresh, one swirl at a time
            </p>
          </div>
        </div>

        <div className="lg:col-span-6">
          <WhiskIllustration className="h-12 w-12 text-burgundy" />
          <h2 className="mt-3 font-serif text-4xl font-semibold text-chocolate">
            Meet {businessConfig.ownerName}
          </h2>
          <p className="mt-4 text-base leading-relaxed text-cocoa">
            Baking began as a joyful ritual at home—experimenting with eggless textures, balance
            of sweetness, and delicate frosting styles that turn ordinary evenings into shared
            memories. Today, {businessConfig.brandName} continues that same personal touch for
            celebrations across Mira Road.
          </p>
          <p className="mt-3 text-base leading-relaxed text-cocoa">
            Every enquiry is handled directly by {businessConfig.ownerName}, so your cake is never
            just an order number—it is baked thoughtfully for your occasion.
          </p>
        </div>
      </section>

      {/* Philosophy Grid */}
      <section className="border-y border-blush/70 bg-white/60 py-16 sm:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="mb-10 text-center">
            <TwinCherries className="mx-auto h-12 w-12" />
            <h2 className="mt-2 font-serif text-3xl font-semibold text-chocolate sm:text-4xl">
              Our Baking Philosophy
            </h2>
          </div>

          <div className="grid gap-6 md:grid-cols-3">
            {[
              {
                title: 'Freshly Baked at Home',
                desc: 'We bake strictly in small batches upon pre-order so your cake arrives tender, fragrant, and freshly finished.',
              },
              {
                title: 'Eggless Creations',
                desc: 'Our menu focuses on moist, indulgent eggless recipes—from towering layered cakes to fudgy brownies and cheesecake jars.',
              },
              {
                title: 'Personalised Celebrations',
                desc: 'Thoughtful colour palettes, handwritten notes, and neat ribboned packaging tailored to the people you love.',
              },
            ].map((item) => (
              <div key={item.title} className="paper-surface rounded-2xl border border-blush p-7 shadow-xs">
                <Sparkles className="h-5 w-5 text-rose" />
                <h3 className="mt-4 font-serif text-2xl font-semibold text-chocolate">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-cocoa">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Behind the Scenes Polaroids */}
      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-22 lg:px-8">
        <div className="grid items-center gap-10 md:grid-cols-2">
          <div>
            <p className="font-script text-2xl text-rose">Behind the scenes</p>
            <h2 className="mt-1 font-serif text-3xl font-semibold text-chocolate sm:text-4xl">
              Slow craft, warm ovens, <em className="italic text-burgundy">happy tables.</em>
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-cocoa sm:text-base">
              From whipping buttercream by hand to placing the very last cherry on top, we love the
              quiet details that make boutique baking feel special.
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              <Link
                to="/menu"
                className="inline-flex items-center gap-2 rounded-full bg-burgundy px-6 py-3 text-sm font-medium text-ivory hover:bg-burgundy-dark"
              >
                Explore Our Menu
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                to="/custom-cakes"
                className="inline-flex items-center rounded-full border border-burgundy px-6 py-3 text-sm font-medium text-burgundy hover:bg-blush/40"
              >
                Design a Cake
              </Link>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="rotate-2 rounded-sm bg-white p-2.5 pb-7 shadow-md ring-1 ring-chocolate/10">
              <img src={catCupcakes} alt="Hand-piped cupcakes" className="aspect-square w-full object-cover" />
              <p className="mt-2 text-center font-script text-lg text-burgundy">Morning swirls</p>
            </div>
            <div className="mt-8 -rotate-2 rounded-sm bg-white p-2.5 pb-7 shadow-md ring-1 ring-chocolate/10">
              <img src={heroVintageCake} alt="Vintage piped cake" className="aspect-square w-full object-cover" />
              <p className="mt-2 text-center font-script text-lg text-burgundy">Cherry on top</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
