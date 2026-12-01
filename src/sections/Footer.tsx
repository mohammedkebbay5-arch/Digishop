import { Gamepad2 } from 'lucide-react'

export function Footer() {
  return (
    <footer className="border-t border-white/10">
      <div className="mx-auto max-w-6xl px-4 py-12">
        <div className="flex flex-col items-start justify-between gap-8 md:flex-row">
          <div className="max-w-sm">
            <div className="flex items-center gap-2">
              <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-indigo-500 to-fuchsia-500">
                <Gamepad2 className="h-4 w-4 text-white" />
              </span>
              <span className="font-bold text-white">
                Digi<span className="text-indigo-400">shop</span>
              </span>
            </div>
            <p className="mt-3 text-sm text-slate-400">
              Instant digital game codes from authorized distribution. PlayStation, Xbox,
              Nintendo, Steam and more.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-10 text-sm md:gap-16">
            <div>
              <p className="font-semibold text-white">Shop</p>
              <ul className="mt-3 space-y-2 text-slate-400">
                <li><a href="#catalog" className="hover:text-white">All cards</a></li>
                <li><a href="#catalog" className="hover:text-white">PlayStation</a></li>
                <li><a href="#catalog" className="hover:text-white">Xbox</a></li>
                <li><a href="#catalog" className="hover:text-white">Steam</a></li>
              </ul>
            </div>
            <div>
              <p className="font-semibold text-white">Support</p>
              <ul className="mt-3 space-y-2 text-slate-400">
                <li><a href="#orders" className="hover:text-white">My orders</a></li>
                <li><a href="#how-it-works" className="hover:text-white">How it works</a></li>
                <li><a href="#top" className="hover:text-white">Refund policy</a></li>
                <li><a href="#top" className="hover:text-white">Contact us</a></li>
              </ul>
            </div>
          </div>
        </div>

        <p className="mt-10 border-t border-white/5 pt-6 text-xs text-slate-600">
          © 2026 Digishop. Prototype storefront — codes shown here are simulated, not real
          product keys. All trademarks belong to their respective owners.
        </p>
      </div>
    </footer>
  )
}
