import { AnimatePresence, motion } from 'framer-motion'
import { ChevronDown, Heart, Menu, Search, ShoppingBag, X } from 'lucide-react'
import { useEffect, useState } from 'react'
import { Link, NavLink, useLocation, useNavigate } from 'react-router-dom'
import { businessConfig } from '../../config/businessConfig'
import { useCart } from '../../context/CartContext'
import { useWishlist } from '../../context/WishlistContext'
import { MEGA_MENU_CATEGORIES } from '../../data/categories'
import { CherryCakeMark } from '../common/BakeryIllustrations'

const NAV_LINKS = [
  { label: 'Home', to: '/' },
  { label: 'Our Menu', to: '/menu', hasMega: true },
  { label: 'Custom Cakes', to: '/custom-cakes' },
  { label: 'Gallery', to: '/gallery' },
  { label: 'Our Story', to: '/about' },
  { label: 'Contact', to: '/contact' },
]

export default function Navbar({ onOpenSearch }) {
  const { itemCount, openDrawer } = useCart()
  const { count: wishlistCount } = useWishlist()
  const [megaOpen, setMegaOpen] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const location = useLocation()
  const navigate = useNavigate()

  useEffect(() => {
    setMobileOpen(false)
    setMegaOpen(false)
  }, [location.pathname, location.search])

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 18)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const handleCategoryClick = (categoryQuery) => {
    setMegaOpen(false)
    setMobileOpen(false)
    if (categoryQuery === 'All') {
      navigate('/menu')
    } else {
      navigate(`/menu?category=${encodeURIComponent(categoryQuery)}`)
    }
  }

  return (
    <header className="sticky top-0 z-40 w-full">
      {/* Top Announcement Strip */}
      <div className="bg-burgundy px-4 py-1.5 text-center text-[11px] font-medium tracking-[0.14em] text-ivory uppercase sm:text-xs">
        {businessConfig.announcementText}
      </div>

      {/* Main Bar */}
      <div
        className={`border-b transition-colors duration-300 ${
          scrolled
            ? 'border-blush bg-ivory/95 shadow-sm backdrop-blur-md'
            : 'border-blush/70 bg-ivory'
        }`}
      >
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-2 px-3 py-2.5 sm:gap-4 sm:px-6 sm:py-3 lg:px-8">
          {/* Mobile Hamburger + Logo */}
          <div className="flex min-w-0 items-center gap-1.5 sm:gap-2.5">
            <button
              onClick={() => setMobileOpen(true)}
              aria-label="Open menu"
              className="shrink-0 cursor-pointer rounded-full p-2 text-chocolate transition hover:bg-blush/60 lg:hidden"
            >
              <Menu className="h-5 w-5" />
            </button>

            <Link to="/" className="group flex min-w-0 items-center gap-2 sm:gap-2.5">
              <CherryCakeMark className="h-8 w-8 shrink-0 text-burgundy transition-transform duration-300 group-hover:rotate-6 sm:h-10 sm:w-10" />
              <div className="min-w-0 leading-tight">
                <span className="block truncate font-serif text-lg font-bold tracking-tight text-burgundy sm:text-[22px]">
                  {businessConfig.brandName}
                </span>
                <span className="hidden font-script text-sm leading-none text-cocoa sm:block">
                  by {businessConfig.ownerName}
                </span>
              </div>
            </Link>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden items-center gap-6 lg:flex xl:gap-7">
            {NAV_LINKS.map((link) =>
              link.hasMega ? (
                <div
                  key={link.to}
                  className="relative"
                  onMouseEnter={() => setMegaOpen(true)}
                  onMouseLeave={() => setMegaOpen(false)}
                >
                  <NavLink
                    to={link.to}
                    className={({ isActive }) =>
                      `inline-flex items-center gap-1 py-2 text-sm font-medium transition hover:text-burgundy ${
                        isActive ? 'text-burgundy' : 'text-chocolate'
                      }`
                    }
                  >
                    {link.label}
                    <ChevronDown
                      className={`h-3.5 w-3.5 transition-transform duration-200 ${
                        megaOpen ? 'rotate-180 text-burgundy' : ''
                      }`}
                    />
                  </NavLink>

                  <AnimatePresence>
                    {megaOpen && (
                      <motion.div
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: 8 }}
                        transition={{ duration: 0.18 }}
                        className="absolute top-full left-1/2 w-[760px] -translate-x-1/2 pt-2"
                      >
                        <div className="overflow-hidden rounded-2xl border border-blush bg-ivory p-5 shadow-xl">
                          <div className="mb-3 flex items-center justify-between border-b border-blush/60 pb-2.5">
                            <p className="font-serif text-lg font-semibold text-chocolate">
                              Explore Our Patisserie
                            </p>
                            <button
                              onClick={() => handleCategoryClick('All')}
                              className="cursor-pointer text-xs font-semibold tracking-wider text-burgundy uppercase hover:underline"
                            >
                              View All Products →
                            </button>
                          </div>

                          <div className="grid grid-cols-4 gap-3.5">
                            {MEGA_MENU_CATEGORIES.slice(0, 7).map((cat) => (
                              <button
                                key={cat.label}
                                onClick={() => handleCategoryClick(cat.query)}
                                className="group cursor-pointer rounded-xl p-1.5 text-left transition hover:bg-peach/60"
                              >
                                <div className="aspect-[4/3] overflow-hidden rounded-lg border border-blush/60 bg-white">
                                  <img
                                    src={cat.image}
                                    alt={cat.label}
                                    className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                                  />
                                </div>
                                <p className="mt-2 font-serif text-sm font-semibold text-chocolate group-hover:text-burgundy">
                                  {cat.label}
                                </p>
                              </button>
                            ))}

                            {/* Custom Cake Promo Tile */}
                            <Link
                              to="/custom-cakes"
                              className="flex flex-col justify-between rounded-xl bg-pistachio/80 p-3.5 text-left transition hover:bg-pistachio"
                            >
                              <div>
                                <p className="font-script text-lg text-burgundy">Made for you</p>
                                <p className="mt-0.5 font-serif text-lg font-bold leading-snug text-chocolate">
                                  Design a Custom Cake
                                </p>
                              </div>
                              <span className="mt-3 text-xs font-semibold text-burgundy underline underline-offset-4">
                                Start Building →
                              </span>
                            </Link>
                          </div>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              ) : (
                <NavLink
                  key={link.to}
                  to={link.to}
                  className={({ isActive }) =>
                    `relative py-2 text-sm font-medium transition hover:text-burgundy ${
                      isActive ? 'text-burgundy' : 'text-chocolate'
                    }`
                  }
                >
                  {({ isActive }) => (
                    <>
                      {link.label}
                      {isActive && (
                        <motion.span
                          layoutId="nav-underline"
                          className="absolute right-0 bottom-0 left-0 h-0.5 rounded-full bg-burgundy"
                        />
                      )}
                    </>
                  )}
                </NavLink>
              ),
            )}
          </nav>

          {/* Right Actions */}
          <div className="flex shrink-0 items-center gap-0.5 sm:gap-2">
            <button
              onClick={onOpenSearch}
              aria-label="Search bakery menu"
              className="cursor-pointer rounded-full p-2 text-chocolate transition hover:bg-blush/60 hover:text-burgundy"
            >
              <Search className="h-5 w-5" />
            </button>

            <Link
              to="/wishlist"
              aria-label="Wishlist"
              className="relative rounded-full p-2 text-chocolate transition hover:bg-blush/60 hover:text-burgundy"
            >
              <Heart className="h-5 w-5" />
              {wishlistCount > 0 && (
                <span className="absolute top-0.5 right-0.5 flex h-4 min-w-4 items-center justify-center rounded-full bg-rose px-1 text-[10px] font-bold text-white">
                  {wishlistCount}
                </span>
              )}
            </Link>

            <button
              onClick={openDrawer}
              aria-label="Shopping bag"
              className="relative cursor-pointer rounded-full p-2 text-chocolate transition hover:bg-blush/60 hover:text-burgundy"
            >
              <ShoppingBag className="h-5 w-5" />
              {itemCount > 0 && (
                <span className="absolute top-0.5 right-0.5 flex h-4 min-w-4 items-center justify-center rounded-full bg-burgundy px-1 text-[10px] font-bold text-white">
                  {itemCount}
                </span>
              )}
            </button>

            <Link
              to="/menu"
              className="ml-1 hidden items-center rounded-full bg-burgundy px-5 py-2 text-sm font-medium text-ivory shadow-sm transition hover:bg-burgundy-dark sm:inline-flex"
            >
              Order Now
            </Link>
          </div>
        </div>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <div className="fixed inset-0 z-50 lg:hidden">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setMobileOpen(false)}
              className="absolute inset-0 bg-chocolate/50 backdrop-blur-xs"
            />
            <motion.aside
              initial={{ x: '-100%' }}
              animate={{ x: 0 }}
              exit={{ x: '-100%' }}
              transition={{ type: 'spring', damping: 28, stiffness: 260 }}
              className="relative z-10 flex h-full w-[82%] max-w-xs flex-col bg-ivory shadow-2xl"
            >
              <div className="flex items-center justify-between border-b border-blush px-5 py-4">
                <div className="flex items-center gap-2">
                  <CherryCakeMark className="h-8 w-8 text-burgundy" />
                  <span className="font-serif text-lg font-bold text-burgundy">
                    {businessConfig.brandName}
                  </span>
                </div>
                <button
                  onClick={() => setMobileOpen(false)}
                  aria-label="Close navigation menu"
                  className="cursor-pointer rounded-full p-1.5 text-chocolate hover:bg-blush/60"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              <div className="flex-1 overflow-y-auto px-5 py-5">
                <nav className="flex flex-col gap-1">
                  {NAV_LINKS.map((link) => (
                    <NavLink
                      key={link.to}
                      to={link.to}
                      className={({ isActive }) =>
                        `rounded-xl px-3.5 py-2.5 font-serif text-xl font-medium transition ${
                          isActive
                            ? 'bg-blush/60 text-burgundy'
                            : 'text-chocolate hover:bg-peach/60'
                        }`
                      }
                    >
                      {link.label}
                    </NavLink>
                  ))}
                </nav>

                <div className="mt-6 border-t border-blush pt-5">
                  <p className="mb-3 px-3 text-xs font-semibold tracking-widest text-rose uppercase">
                    Browse Categories
                  </p>
                  <div className="grid grid-cols-2 gap-2">
                    {MEGA_MENU_CATEGORIES.map((cat) => (
                      <button
                        key={cat.label}
                        onClick={() => handleCategoryClick(cat.query)}
                        className="cursor-pointer rounded-lg border border-blush bg-white px-3 py-2 text-left text-xs font-medium text-chocolate transition hover:border-burgundy hover:text-burgundy"
                      >
                        {cat.label}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              <div className="border-t border-blush bg-peach/40 p-5">
                <Link
                  to="/custom-cakes"
                  className="block w-full rounded-full bg-burgundy py-3 text-center text-sm font-medium text-ivory"
                >
                  Design Your Cake
                </Link>
                <p className="mt-2.5 text-center text-[11px] text-cocoa">
                  {businessConfig.locationShort}
                </p>
              </div>
            </motion.aside>
          </div>
        )}
      </AnimatePresence>
    </header>
  )
}
