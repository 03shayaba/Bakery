import { MotionConfig } from 'framer-motion'
import { Toaster } from 'react-hot-toast'
import { BrowserRouter } from 'react-router-dom'
import { CartProvider } from './context/CartContext'
import { WishlistProvider } from './context/WishlistContext'
import AppRoutes from './routes/AppRoutes'

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <BrowserRouter>
        <WishlistProvider>
          <CartProvider>
            <AppRoutes />
            <Toaster
              position="bottom-center"
              toastOptions={{
                style: {
                  background: '#492C28',
                  color: '#FFF9F2',
                  borderRadius: '9999px',
                  fontSize: '13px',
                  padding: '10px 18px',
                },
                success: {
                  iconTheme: { primary: '#F8D8D8', secondary: '#781D35' },
                },
              }}
            />
          </CartProvider>
        </WishlistProvider>
      </BrowserRouter>
    </MotionConfig>
  )
}
