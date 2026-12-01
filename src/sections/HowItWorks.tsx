import { Search, CreditCard, Zap } from 'lucide-react'

const STEPS = [
  {
    icon: Search,
    step: '01',
    title: 'Pick your card',
    text: 'Choose a platform, region and amount. Region must match your account’s store region.',
  },
  {
    icon: CreditCard,
    step: '02',
    title: 'Pay securely',
    text: 'Checkout with card or crypto. Every order passes fraud screening for your protection.',
  },
  {
    icon: Zap,
    step: '03',
    title: 'Get code instantly',
    text: 'Your code appears on screen and lands in your inbox. Redeem it right away.',
  },
]

export function HowItWorks() {
  return (
    <section id="how-it-works" className="border-y border-white/5 bg-white/[0.02]">
      <div className="mx-auto max-w-6xl px-4 py-16">
        <h2 className="text-center text-3xl font-bold tracking-tight text-white">How it works</h2>
        <p className="mx-auto mt-2 max-w-md text-center text-slate-400">
          From cart to gameplay in under a minute.
        </p>
        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {STEPS.map(({ icon: Icon, step, title, text }) => (
            <div key={step} className="relative rounded-2xl border border-white/10 bg-white/5 p-6">
              <span className="absolute right-5 top-4 text-4xl font-extrabold text-white/10">
                {step}
              </span>
              <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-indigo-500/20">
                <Icon className="h-5 w-5 text-indigo-400" />
              </span>
              <h3 className="mt-4 font-semibold text-white">{title}</h3>
              <p className="mt-1.5 text-sm text-slate-400">{text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
