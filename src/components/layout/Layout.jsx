import { useEffect, useState } from 'react'
import { Outlet, useLocation } from 'react-router-dom'
import CartDrawer from '../cart/CartDrawer'
import Footer from './Footer'
import MobileBottomNav from './MobileBottomNav'
import Navbar from './Navbar'
import SearchOverlay from './SearchOverlay'

export default function Layout() {
  const [searchOpen, setSearchOpen] = useState(false)
  const location = useLocation()

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' })
  }, [location.pathname])

  return (
    <div className="flex min-h-screen flex-col bg-ivory text-chocolate">
      <Navbar onOpenSearch={() => setSearchOpen(true)} />
      <main className="flex-1">
        <Outlet />
      </main>
      <Footer />
      <MobileBottomNav />
      <CartDrawer />
      <SearchOverlay isOpen={searchOpen} onClose={() => setSearchOpen(false)} />
    </div>
  )
}
