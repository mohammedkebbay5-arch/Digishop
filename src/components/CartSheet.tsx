import { Minus, Plus, Trash2, ShoppingCart } from 'lucide-react'
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetFooter,
} from '@/components/ui/sheet'
import { Button } from '@/components/ui/button'
import { Separator } from '@/components/ui/separator'
import { formatPrice } from '@/data/products'
import { useCart } from '@/context/CartContext'
import { useState } from 'react'
import { CheckoutDialog } from '@/components/CheckoutDialog'

export function CartSheet() {
  const { lines, isOpen, setOpen, remove, setQuantity, total } = useCart()
  const [checkoutOpen, setCheckoutOpen] = useState(false)

  return (
    <>
      <Sheet open={isOpen} onOpenChange={setOpen}>
        <SheetContent className="border-white/10 bg-[#0e1120] text-white">
          <SheetHeader>
            <SheetTitle className="text-white">Your cart</SheetTitle>
          </SheetHeader>

          {lines.length === 0 ? (
            <div className="flex flex-col items-center justify-center gap-3 py-16 text-center">
              <ShoppingCart className="h-10 w-10 text-slate-600" />
              <p className="text-slate-400">Your cart is empty.</p>
              <Button
                variant="outline"
                className="border-white/20 bg-transparent text-white hover:bg-white/10 hover:text-white"
                onClick={() => setOpen(false)}
              >
                Keep browsing
              </Button>
            </div>
          ) : (
            <>
              <div className="mt-6 flex-1 space-y-4 overflow-y-auto pr-1">
                {lines.map((line) => (
                  <div key={line.key} className="rounded-xl border border-white/10 bg-white/5 p-4">
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <p className="font-medium text-white">{line.productName}</p>
                        <p className="mt-0.5 text-xs text-slate-400">Region: {line.region}</p>
                      </div>
                      <p className="font-semibold text-white">
                        {formatPrice(line.price * line.quantity)}
                      </p>
                    </div>
                    <div className="mt-3 flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <button
                          onClick={() => setQuantity(line.key, line.quantity - 1)}
                          className="flex h-7 w-7 items-center justify-center rounded-md border border-white/10 text-slate-300 hover:bg-white/10"
                          aria-label="Decrease quantity"
                        >
                          <Minus className="h-3.5 w-3.5" />
                        </button>
                        <span className="w-6 text-center text-sm">{line.quantity}</span>
                        <button
                          onClick={() => setQuantity(line.key, line.quantity + 1)}
                          className="flex h-7 w-7 items-center justify-center rounded-md border border-white/10 text-slate-300 hover:bg-white/10"
                          aria-label="Increase quantity"
                        >
                          <Plus className="h-3.5 w-3.5" />
                        </button>
                      </div>
                      <button
                        onClick={() => remove(line.key)}
                        className="text-slate-500 transition hover:text-red-400"
                        aria-label="Remove item"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>

              <SheetFooter className="mt-6">
                <Separator className="bg-white/10" />
                <div className="flex items-center justify-between py-3">
                  <span className="text-slate-400">Total</span>
                  <span className="text-xl font-bold text-white">{formatPrice(total)}</span>
                </div>
                <Button
                  className="w-full bg-indigo-600 text-white hover:bg-indigo-500"
                  onClick={() => setCheckoutOpen(true)}
                >
                  Checkout — {formatPrice(total)}
                </Button>
                <p className="pt-2 text-center text-xs text-slate-500">
                  Codes delivered instantly after payment
                </p>
              </SheetFooter>
            </>
          )}
        </SheetContent>
      </Sheet>

      <CheckoutDialog open={checkoutOpen} onOpenChange={setCheckoutOpen} />
    </>
  )
}
