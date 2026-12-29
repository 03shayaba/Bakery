import { createContext, useContext, useEffect, useMemo, useState } from 'react'
import toast from 'react-hot-toast'

const STORAGE_KEY = 'sk_home_bakers_wishlist_v1'
const WishlistContext = createContext(null)

export function WishlistProvider({ children }) {
  const [ids, setIds] = useState(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY)
      return raw ? JSON.parse(raw) : []
    } catch {
      return []
    }
  })

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(ids))
    } catch {
      // ignore storage quota errors
    }
  }, [ids])

  const toggleWishlist = (productId, productName) => {
    setIds((prev) => {
      const exists = prev.includes(productId)
      if (exists) {
        toast('Removed from wishlist')
        return prev.filter((id) => id !== productId)
      }
      toast.success(productName ? `${productName} saved to wishlist` : 'Saved to wishlist')
      return [...prev, productId]
    })
  }

  const removeFromWishlist = (productId) => {
    setIds((prev) => prev.filter((id) => id !== productId))
  }

  const isWishlisted = (productId) => ids.includes(productId)

  const value = useMemo(
    () => ({
      ids,
      count: ids.length,
      toggleWishlist,
      removeFromWishlist,
      isWishlisted,
    }),
    [ids],
  )

  return <WishlistContext.Provider value={value}>{children}</WishlistContext.Provider>
}

export function useWishlist() {
  const ctx = useContext(WishlistContext)
  if (!ctx) throw new Error('useWishlist must be used within WishlistProvider')
  return ctx
}
