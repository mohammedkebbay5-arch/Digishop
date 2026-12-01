import { useMemo, useState } from 'react'
import { PRODUCTS } from '@/data/products'
import { ProductCard } from '@/components/ProductCard'
import { Input } from '@/components/ui/input'
import { Search } from 'lucide-react'

export function Catalog() {
  const [query, setQuery] = useState('')

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase()
    if (!q) return PRODUCTS
    return PRODUCTS.filter(
      (p) =>
        p.brand.toLowerCase().includes(q) ||
        p.name.toLowerCase().includes(q) ||
        p.description.toLowerCase().includes(q),
    )
  }, [query])

  return (
    <section id="catalog" className="mx-auto max-w-6xl px-4 py-16">
      <div className="flex flex-col items-start justify-between gap-4 md:flex-row md:items-end">
        <div>
          <h2 className="text-3xl font-bold tracking-tight text-white">Choose your card</h2>
          <p className="mt-2 text-slate-400">
            Every code is sourced from authorized distributors and delivered automatically.
          </p>
        </div>
        <div className="relative w-full md:w-72">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-500" />
          <Input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search cards…"
            className="border-white/10 bg-white/5 pl-9 text-white placeholder:text-slate-500"
          />
        </div>
      </div>

      {filtered.length === 0 ? (
        <p className="mt-10 text-center text-slate-400">No cards match “{query}”.</p>
      ) : (
        <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      )}
    </section>
  )
}
