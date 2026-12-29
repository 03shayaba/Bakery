import { createContext, useContext, useEffect, useMemo, useState } from 'react'
import toast from 'react-hot-toast'

const STORAGE_KEY = 'sk_home_bakers_cart_v1'
const CartContext = createContext(null)

/**
 * Generates a unique line-item key so the same product with different
 * weight, flavour, or cake message is stored as a separate cart item.
 */
function makeCartKey({ id, weight = '', flavour = '', cakeMessage = '' }) {
  return [id, weight.trim(), flavour.trim(), cakeMessage.trim().toLowerCase()].join('::')
}

export function CartProvider({ children }) {
  const [items, setItems] = useState(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY)
      return raw ? JSON.parse(raw) : []
    } catch {
      return []
    }
  })
  const [isDrawerOpen, setIsDrawerOpen] = useState(false)

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(items))
    } catch {
      // ignore storage quota errors
    }
  }, [items])

  const addItem = ({
    product,
    weight = '',
    flavour = '',
    cakeMessage = '',
    specialInstructions = '',
    preferredDate = '',
    qty = 1,
    unitPrice,
    openDrawer = false,
  }) => {
    const key = makeCartKey({ id: product.id, weight, flavour, cakeMessage })
    setItems((prev) => {
      const existing = prev.find((i) => i.key === key)
      if (existing) {
        return prev.map((i) => (i.key === key ? { ...i, qty: i.qty + qty } : i))
      }
      return [
        ...prev,
        {
          key,
          id: product.id,
          slug: product.slug,
          name: product.name,
          category: product.category,
          image: product.images?.[0],
          weight,
          flavour,
          cakeMessage,
          specialInstructions,
          preferredDate,
          unitPrice: unitPrice ?? product.price,
          qty,
        },
      ]
    })
    toast.success(`${product.name} added to your bag`)
    if (openDrawer) setIsDrawerOpen(true)
  }

  const updateQty = (key, delta) => {
    setItems((prev) =>
      prev
        .map((item) => (item.key === key ? { ...item, qty: item.qty + delta } : item))
        .filter((item) => item.qty > 0),
    )
  }

  const removeItem = (key) => {
    setItems((prev) => prev.filter((item) => item.key !== key))
    toast('Item removed from bag', { icon: '🧁' })
  }

  const clearCart = () => {
    setItems([])
  }

  const value = useMemo(() => {
    const itemCount = items.reduce((sum, i) => sum + i.qty, 0)
    const subtotal = items.reduce((sum, i) => sum + i.unitPrice * i.qty, 0)
    return {
      items,
      itemCount,
      subtotal,
      isDrawerOpen,
      openDrawer: () => setIsDrawerOpen(true),
      closeDrawer: () => setIsDrawerOpen(false),
      addItem,
      updateQty,
      removeItem,
      clearCart,
    }
  }, [items, isDrawerOpen])

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>
}

export function useCart() {
  const ctx = useContext(CartContext)
  if (!ctx) throw new Error('useCart must be used within CartProvider')
  return ctx
}
