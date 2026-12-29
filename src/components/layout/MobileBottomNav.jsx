import { Cake, Grid2X2, Heart, Home, ShoppingBag } from 'lucide-react'
import { NavLink } from 'react-router-dom'
import { useCart } from '../../context/CartContext'
import { useWishlist } from '../../context/WishlistContext'

export default function MobileBottomNav() {
  const { itemCount, openDrawer } = useCart()
  const { count: wishlistCount } = useWishlist()

  const itemClass = ({ isActive }) =>
    `flex flex-col items-center justify-center gap-0.5 py-2 text-[10px] font-medium transition ${
      isActive ? 'text-burgundy' : 'text-cocoa'
    }`

  return (
    <nav
      aria-label="Mobile navigation"
      className="fixed right-0 bottom-0 left-0 z-30 border-t border-blush bg-ivory/95 px-2 pb-[env(safe-area-inset-bottom)] backdrop-blur-md lg:hidden"
    >
      <div className="grid grid-cols-5 items-center">
        <NavLink to="/" className={itemClass}>
          <Home className="h-5 w-5" />
          <span>Home</span>
        </NavLink>
        <NavLink to="/menu" className={itemClass}>
          <Grid2X2 className="h-5 w-5" />
          <span>Menu</span>
        </NavLink>
        <NavLink to="/custom-cakes" className={itemClass}>
          <Cake className="h-5 w-5" />
          <span>Custom</span>
        </NavLink>
        <NavLink to="/wishlist" className={itemClass}>
          <span className="relative">
            <Heart className="h-5 w-5" />
            {wishlistCount > 0 && (
              <span className="absolute -top-1 -right-1.5 flex h-3.5 min-w-3.5 items-center justify-center rounded-full bg-rose px-0.5 text-[9px] font-bold text-white">
                {wishlistCount}
              </span>
            )}
          </span>
          <span>Wishlist</span>
        </NavLink>
        <button
          onClick={openDrawer}
          className="flex cursor-pointer flex-col items-center justify-center gap-0.5 py-2 text-[10px] font-medium text-cocoa transition hover:text-burgundy"
        >
          <span className="relative">
            <ShoppingBag className="h-5 w-5" />
            {itemCount > 0 && (
              <span className="absolute -top-1 -right-1.5 flex h-3.5 min-w-3.5 items-center justify-center rounded-full bg-burgundy px-0.5 text-[9px] font-bold text-white">
                {itemCount}
              </span>
            )}
          </span>
          <span>Bag</span>
        </button>
      </div>
    </nav>
  )
}
