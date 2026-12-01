import { createContext, useCallback, useContext, useMemo, useState, type ReactNode } from 'react'
import type { CartLine } from '@/data/products'

interface CartContextValue {
  lines: CartLine[]
  add: (line: Omit<CartLine, 'quantity'>) => void
  remove: (key: string) => void
  setQuantity: (key: string, quantity: number) => void
  clear: () => void
  count: number
  total: number
  isOpen: boolean
  setOpen: (open: boolean) => void
}

const CartContext = createContext<CartContextValue | null>(null)

export function CartProvider({ children }: { children: ReactNode }) {
  const [lines, setLines] = useState<CartLine[]>([])
  const [isOpen, setOpen] = useState(false)

  const add = useCallback((line: Omit<CartLine, 'quantity'>) => {
    setLines((prev) => {
      const existing = prev.find((l) => l.key === line.key)
      if (existing) {
        return prev.map((l) => (l.key === line.key ? { ...l, quantity: l.quantity + 1 } : l))
      }
      return [...prev, { ...line, quantity: 1 }]
    })
    setOpen(true)
  }, [])

  const remove = useCallback((key: string) => {
    setLines((prev) => prev.filter((l) => l.key !== key))
  }, [])

  const setQuantity = useCallback((key: string, quantity: number) => {
    setLines((prev) =>
      quantity <= 0
        ? prev.filter((l) => l.key !== key)
        : prev.map((l) => (l.key === key ? { ...l, quantity } : l)),
    )
  }, [])

  const clear = useCallback(() => setLines([]), [])

  const { count, total } = useMemo(
    () => ({
      count: lines.reduce((s, l) => s + l.quantity, 0),
      total: lines.reduce((s, l) => s + l.quantity * l.price, 0),
    }),
    [lines],
  )

  const value = useMemo(
    () => ({ lines, add, remove, setQuantity, clear, count, total, isOpen, setOpen }),
    [lines, add, remove, setQuantity, clear, count, total, isOpen],
  )

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>
}

export function useCart() {
  const ctx = useContext(CartContext)
  if (!ctx) throw new Error('useCart must be used within CartProvider')
  return ctx
}
