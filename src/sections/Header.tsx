import { Gamepad2, ShieldCheck, Zap } from 'lucide-react'
import { useCart } from '@/context/CartContext'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { CartSheet } from '@/components/CartSheet'

export function Header() {
  const { count, setOpen } = useCart()

  return (
    <header className="sticky top-0 z-40 border-b border-white/10 bg-[#0b0e1a]/80 backdrop-blur-lg">
      <div className="bg-gradient-to-r from-indigo-600 via-violet-600 to-fuchsia-600 px-4 py-1.5 text-center text-xs font-medium text-white">
        <Zap className="mr-1 inline h-3.5 w-3.5" />
        Instant code delivery, 24/7 — codes appear on screen and in your email
      </div>
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3">
        <a href="#top" className="flex items-center gap-2">
          <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-indigo-500 to-fuchsia-500">
            <Gamepad2 className="h-5 w-5 text-white" />
          </span>
          <span className="text-lg font-bold tracking-tight text-white">
            Digi<span className="text-indigo-400">shop</span>
          </span>
        </a>

        <nav className="hidden items-center gap-6 text-sm text-slate-300 md:flex">
          <a href="#catalog" className="transition hover:text-white">Store</a>
          <a href="#how-it-works" className="transition hover:text-white">How it works</a>
          <a href="#orders" className="transition hover:text-white">My orders</a>
        </nav>

        <div className="flex items-center gap-3">
          <div className="hidden items-center gap-1.5 text-xs text-slate-400 lg:flex">
            <ShieldCheck className="h-4 w-4 text-emerald-400" />
            Buyer protection
          </div>
          <Button
            onClick={() => setOpen(true)}
            className="bg-indigo-600 text-white hover:bg-indigo-500"
          >
            Cart
            <Badge className="ml-2 bg-white/20 text-white hover:bg-white/20">
              {count}
            </Badge>
          </Button>
        </div>
      </div>
      <CartSheet />
    </header>
  )
}
