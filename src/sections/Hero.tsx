import { Zap, ShieldCheck, Headset } from 'lucide-react'
import { Button } from '@/components/ui/button'

const TRUST = [
  { icon: Zap, title: 'Instant delivery', text: 'Codes revealed on screen the second payment clears' },
  { icon: ShieldCheck, title: 'Secure checkout', text: 'PCI-compliant payments with fraud screening' },
  { icon: Headset, title: '24/7 support', text: 'Real humans, average reply under 5 minutes' },
]

export function Hero() {
  return (
    <section id="top" className="relative overflow-hidden">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(99,102,241,0.25),transparent_60%)]" />
      <div className="relative mx-auto max-w-6xl px-4 pb-16 pt-16 text-center md:pt-24">
        <span className="inline-block rounded-full border border-indigo-500/40 bg-indigo-500/10 px-4 py-1 text-xs font-semibold uppercase tracking-widest text-indigo-300">
          Digital game codes
        </span>
        <h1 className="mx-auto mt-6 max-w-3xl text-4xl font-extrabold leading-tight tracking-tight text-white md:text-6xl">
          Game codes, delivered{' '}
          <span className="bg-gradient-to-r from-indigo-400 via-violet-400 to-fuchsia-400 bg-clip-text text-transparent">
            in seconds
          </span>
        </h1>
        <p className="mx-auto mt-5 max-w-xl text-base text-slate-400 md:text-lg">
          PlayStation, Xbox, Nintendo, Steam and more. Pay securely, get your code
          instantly — no account needed to check out.
        </p>
        <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
          <Button
            size="lg"
            className="bg-indigo-600 text-white hover:bg-indigo-500"
            onClick={() => document.getElementById('catalog')?.scrollIntoView({ behavior: 'smooth' })}
          >
            Browse cards
          </Button>
          <Button
            size="lg"
            variant="outline"
            className="border-white/20 bg-transparent text-white hover:bg-white/10 hover:text-white"
            onClick={() => document.getElementById('how-it-works')?.scrollIntoView({ behavior: 'smooth' })}
          >
            How it works
          </Button>
        </div>

        <div className="mx-auto mt-16 grid max-w-4xl gap-4 md:grid-cols-3">
          {TRUST.map(({ icon: Icon, title, text }) => (
            <div
              key={title}
              className="rounded-2xl border border-white/10 bg-white/5 p-5 text-left backdrop-blur"
            >
              <Icon className="h-6 w-6 text-indigo-400" />
              <h3 className="mt-3 font-semibold text-white">{title}</h3>
              <p className="mt-1 text-sm text-slate-400">{text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
