import { Instagram, MapPin, MessageCircle } from 'lucide-react'
import { Link } from 'react-router-dom'
import { businessConfig } from '../../config/businessConfig'
import { CherryCakeMark, TwinCherries } from '../common/BakeryIllustrations'
import { ScallopDivider } from '../common/ScallopDivider'

export default function Footer() {
  return (
    <div className="relative mt-auto pb-[72px] lg:pb-0">
      <ScallopDivider fill="#781D35" />
      <footer className="bg-burgundy text-ivory">
        <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
          <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">
            {/* Brand */}
            <div className="space-y-4">
              <div className="flex items-center gap-2.5">
                <span className="flex h-11 w-11 items-center justify-center rounded-full bg-ivory text-burgundy">
                  <CherryCakeMark className="h-7 w-7" />
                </span>
                <div>
                  <p className="font-serif text-2xl font-bold leading-none text-ivory">
                    {businessConfig.brandName}
                  </p>
                  <p className="font-script text-base text-blush">
                    baked by {businessConfig.ownerName}
                  </p>
                </div>
              </div>
              <p className="text-sm leading-relaxed text-ivory/80">
                Handcrafted eggless celebration cakes, bento boxes, cupcakes, brownies, and
                desserts made in small batches in Mira Road.
              </p>
              <TwinCherries className="h-12 w-12 opacity-90" />
            </div>

            {/* Quick Links */}
            <div>
              <h3 className="font-serif text-xl font-semibold text-blush">Explore</h3>
              <ul className="mt-4 space-y-2.5 text-sm text-ivory/85">
                <li>
                  <Link to="/" className="transition hover:text-blush">Home</Link>
                </li>
                <li>
                  <Link to="/menu" className="transition hover:text-blush">Our Menu</Link>
                </li>
                <li>
                  <Link to="/custom-cakes" className="transition hover:text-blush">Custom Cakes</Link>
                </li>
                <li>
                  <Link to="/gallery" className="transition hover:text-blush">Bakery Gallery</Link>
                </li>
                <li>
                  <Link to="/about" className="transition hover:text-blush">Our Story</Link>
                </li>
                <li>
                  <Link to="/contact" className="transition hover:text-blush">Contact &amp; Enquiry</Link>
                </li>
              </ul>
            </div>

            {/* Categories */}
            <div>
              <h3 className="font-serif text-xl font-semibold text-blush">Sweet Menu</h3>
              <ul className="mt-4 space-y-2.5 text-sm text-ivory/85">
                {['Celebration Cakes', 'Mini Cakes', 'Cupcakes', 'Brownies', 'Muffins', 'Chocolates'].map(
                  (cat) => (
                    <li key={cat}>
                      <Link
                        to={`/menu?category=${encodeURIComponent(cat)}`}
                        className="transition hover:text-blush"
                      >
                        {cat}
                      </Link>
                    </li>
                  ),
                )}
              </ul>
            </div>

            {/* Contact */}
            <div className="space-y-4">
              <h3 className="font-serif text-xl font-semibold text-blush">Say Hello</h3>
              <div className="space-y-3 text-sm text-ivory/85">
                <p className="flex items-start gap-2.5">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-blush" />
                  <span>{businessConfig.locationShort}</span>
                </p>
                <a
                  href={businessConfig.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2.5 transition hover:text-blush"
                >
                  <Instagram className="h-4 w-4 shrink-0 text-blush" />
                  <span>{businessConfig.instagramHandle}</span>
                </a>
                <Link
                  to="/contact"
                  className="flex items-center gap-2.5 transition hover:text-blush"
                >
                  <MessageCircle className="h-4 w-4 shrink-0 text-blush" />
                  <span>WhatsApp Enquiry</span>
                </Link>
              </div>
              <p className="rounded-xl border border-ivory/15 bg-burgundy-dark/60 p-3 text-xs leading-relaxed text-ivory/75">
                {businessConfig.hoursNote}
              </p>
            </div>
          </div>

          <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-ivory/15 pt-6 text-xs text-ivory/70 sm:flex-row">
            <p>
              © {new Date().getFullYear()} {businessConfig.brandName}. Made with warmth in Mira Road.
            </p>
            <p className="text-center sm:text-right">{businessConfig.legalNotice}</p>
          </div>
        </div>
      </footer>
    </div>
  )
}
