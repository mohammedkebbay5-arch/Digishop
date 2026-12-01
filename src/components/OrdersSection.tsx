import { useEffect, useState } from 'react'
import { Copy, PackageOpen } from 'lucide-react'
import { toast } from 'sonner'
import { Button } from '@/components/ui/button'
import { formatPrice, type Order } from '@/data/products'
import { loadOrders } from '@/components/CheckoutDialog'

export function OrdersSection() {
  const [orders, setOrders] = useState<Order[]>([])

  useEffect(() => {
    setOrders(loadOrders())
    const handler = () => setOrders(loadOrders())
    window.addEventListener('digishop:orders-updated', handler)
    return () => window.removeEventListener('digishop:orders-updated', handler)
  }, [])

  const copyCode = (code: string) => {
    navigator.clipboard.writeText(code)
    toast.success('Code copied to clipboard')
  }

  return (
    <section id="orders" className="mx-auto max-w-6xl px-4 py-16">
      <h2 className="text-3xl font-bold tracking-tight text-white">My orders</h2>
      <p className="mt-2 text-slate-400">
        Codes from this device’s purchases. Create an account later to sync orders across devices.
      </p>

      {orders.length === 0 ? (
        <div className="mt-8 flex flex-col items-center gap-3 rounded-2xl border border-dashed border-white/15 py-16 text-center">
          <PackageOpen className="h-10 w-10 text-slate-600" />
          <p className="text-slate-400">No orders yet — your codes will appear here after checkout.</p>
        </div>
      ) : (
        <div className="mt-8 space-y-4">
          {orders.map((order) => (
            <div key={order.id} className="rounded-2xl border border-white/10 bg-white/5 p-5">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div>
                  <p className="font-semibold text-white">{order.id}</p>
                  <p className="text-xs text-slate-500">
                    {new Date(order.date).toLocaleString()} · {order.email}
                  </p>
                </div>
                <p className="font-bold text-white">{formatPrice(order.total)}</p>
              </div>
              <div className="mt-4 grid gap-2 md:grid-cols-2">
                {order.items.map((item, i) => (
                  <div
                    key={i}
                    className="flex items-center justify-between gap-2 rounded-lg bg-black/30 px-3 py-2"
                  >
                    <div className="min-w-0">
                      <p className="truncate text-sm text-white">{item.productName}</p>
                      <code className="font-mono text-xs tracking-wider text-emerald-300">
                        {item.code}
                      </code>
                    </div>
                    <Button
                      size="icon"
                      variant="ghost"
                      className="text-slate-400 hover:text-white"
                      onClick={() => copyCode(item.code)}
                      aria-label="Copy code"
                    >
                      <Copy className="h-4 w-4" />
                    </Button>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      )}
    </section>
  )
}
