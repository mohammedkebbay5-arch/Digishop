import { useState } from 'react'
import { CheckCircle2, Copy, CreditCard, Bitcoin, Zap, Loader2 } from 'lucide-react'
import { toast } from 'sonner'
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from '@/components/ui/dialog'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Separator } from '@/components/ui/separator'
import {
  formatPrice,
  generateCode,
  type Order,
  type OrderItem,
} from '@/data/products'
import { useCart } from '@/context/CartContext'

const ORDERS_KEY = 'digishop-orders'

export function loadOrders(): Order[] {
  try {
    return JSON.parse(localStorage.getItem(ORDERS_KEY) ?? '[]')
  } catch {
    return []
  }
}

function saveOrder(order: Order) {
  const orders = loadOrders()
  orders.unshift(order)
  localStorage.setItem(ORDERS_KEY, JSON.stringify(orders))
  window.dispatchEvent(new Event('digishop:orders-updated'))
}

type Step = 'details' | 'processing' | 'done'

export function CheckoutDialog({
  open,
  onOpenChange,
}: {
  open: boolean
  onOpenChange: (open: boolean) => void
}) {
  const { lines, total, clear, setOpen: setCartOpen } = useCart()
  const [step, setStep] = useState<Step>('details')
  const [email, setEmail] = useState('')
  const [method, setMethod] = useState<'card' | 'crypto'>('card')
  const [order, setOrder] = useState<Order | null>(null)

  const canPay = /.+@.+\..+/.test(email) && lines.length > 0

  const handlePay = () => {
    if (!canPay) return
    setStep('processing')
    // Simulate payment processing + stock dispatch
    setTimeout(() => {
      const items: OrderItem[] = lines.flatMap((l) =>
        Array.from({ length: l.quantity }, () => ({ ...l, code: generateCode() })),
      )
      const newOrder: Order = {
        id: `DS-${Date.now().toString(36).toUpperCase()}`,
        email,
        date: new Date().toISOString(),
        items,
        total,
      }
      saveOrder(newOrder)
      setOrder(newOrder)
      clear()
      setCartOpen(false)
      setStep('done')
    }, 1800)
  }

  const handleClose = (next: boolean) => {
    onOpenChange(next)
    if (!next) setTimeout(() => setStep('details'), 200)
  }

  const copyCode = (code: string) => {
    navigator.clipboard.writeText(code)
    toast.success('Code copied to clipboard')
  }

  return (
    <Dialog open={open} onOpenChange={handleClose}>
      <DialogContent className="border-white/10 bg-[#0e1120] text-white sm:max-w-md">
        {step === 'details' && (
          <>
            <DialogHeader>
              <DialogTitle className="text-white">Checkout</DialogTitle>
              <DialogDescription className="text-slate-400">
                Pay securely — your codes arrive instantly.
              </DialogDescription>
            </DialogHeader>

            <div className="space-y-4 py-2">
              <div className="space-y-1.5">
                <Label htmlFor="email" className="text-slate-300">Email for code delivery</Label>
                <Input
                  id="email"
                  type="email"
                  placeholder="you@example.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="border-white/10 bg-white/5 text-white placeholder:text-slate-600"
                />
              </div>

              <div className="space-y-1.5">
                <Label className="text-slate-300">Payment method</Label>
                <div className="grid grid-cols-2 gap-2">
                  <button
                    onClick={() => setMethod('card')}
                    className={`flex items-center gap-2 rounded-lg border px-3 py-2.5 text-sm font-medium transition ${
                      method === 'card'
                        ? 'border-indigo-500 bg-indigo-500/20 text-white'
                        : 'border-white/10 bg-white/5 text-slate-300 hover:border-white/30'
                    }`}
                  >
                    <CreditCard className="h-4 w-4" /> Card
                  </button>
                  <button
                    onClick={() => setMethod('crypto')}
                    className={`flex items-center gap-2 rounded-lg border px-3 py-2.5 text-sm font-medium transition ${
                      method === 'crypto'
                        ? 'border-indigo-500 bg-indigo-500/20 text-white'
                        : 'border-white/10 bg-white/5 text-slate-300 hover:border-white/30'
                    }`}
                  >
                    <Bitcoin className="h-4 w-4" /> Crypto
                  </button>
                </div>
              </div>

              <div className="rounded-xl border border-white/10 bg-white/5 p-4">
                {lines.map((l) => (
                  <div key={l.key} className="flex justify-between py-1 text-sm">
                    <span className="text-slate-300">
                      {l.productName} × {l.quantity}
                    </span>
                    <span className="text-white">{formatPrice(l.price * l.quantity)}</span>
                  </div>
                ))}
                <Separator className="my-2 bg-white/10" />
                <div className="flex justify-between font-semibold">
                  <span>Total</span>
                  <span>{formatPrice(total)}</span>
                </div>
              </div>

              <Button
                className="w-full bg-indigo-600 text-white hover:bg-indigo-500"
                disabled={!canPay}
                onClick={handlePay}
              >
                <Zap className="mr-1.5 h-4 w-4" />
                Pay {formatPrice(total)}
              </Button>
              {!canPay && email && !/.+@.+\..+/.test(email) && (
                <p className="text-center text-xs text-amber-400">Enter a valid email address</p>
              )}
            </div>
          </>
        )}

        {step === 'processing' && (
          <div className="flex flex-col items-center gap-4 py-12 text-center">
            <Loader2 className="h-10 w-10 animate-spin text-indigo-400" />
            <p className="font-medium text-white">Processing payment…</p>
            <p className="text-sm text-slate-400">Confirming with your bank and fetching codes</p>
          </div>
        )}

        {step === 'done' && order && (
          <>
            <DialogHeader>
              <DialogTitle className="flex items-center gap-2 text-white">
                <CheckCircle2 className="h-5 w-5 text-emerald-400" />
                Order complete
              </DialogTitle>
              <DialogDescription className="text-slate-400">
                Order {order.id} — codes also sent to {order.email}
              </DialogDescription>
            </DialogHeader>

            <div className="max-h-72 space-y-3 overflow-y-auto py-2">
              {order.items.map((item, i) => (
                <div
                  key={i}
                  className="rounded-xl border border-emerald-500/30 bg-emerald-500/10 p-4"
                >
                  <div className="flex items-center justify-between">
                    <p className="text-sm font-medium text-white">
                      {item.productName} <span className="text-slate-400">({item.region})</span>
                    </p>
                  </div>
                  <div className="mt-2 flex items-center justify-between gap-2">
                    <code className="flex-1 rounded-lg bg-black/40 px-3 py-2 font-mono text-sm tracking-wider text-emerald-300">
                      {item.code}
                    </code>
                    <Button
                      size="icon"
                      variant="outline"
                      className="border-white/20 bg-transparent text-white hover:bg-white/10 hover:text-white"
                      onClick={() => copyCode(item.code)}
                      aria-label="Copy code"
                    >
                      <Copy className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
              ))}
            </div>

            <Button
              className="w-full bg-indigo-600 text-white hover:bg-indigo-500"
              onClick={() => handleClose(false)}
            >
              Done
            </Button>
          </>
        )}
      </DialogContent>
    </Dialog>
  )
}
