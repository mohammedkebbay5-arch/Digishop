import { useState } from 'react'
import { ShoppingCart } from 'lucide-react'
import { toast } from 'sonner'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import { formatPrice, type Denomination, type Product } from '@/data/products'
import { useCart } from '@/context/CartContext'

export function ProductCard({ product }: { product: Product }) {
  const [region, setRegion] = useState(product.regions[0])
  const [denom, setDenom] = useState<Denomination>(product.denominations[0])
  const { add } = useCart()

  const handleAdd = () => {
    add({
      key: `${product.id}|${region}|${denom.label}`,
      productId: product.id,
      productName: `${product.brand} ${product.name} ${denom.label}`,
      brand: product.brand,
      region,
      denominationLabel: denom.label,
      price: denom.price,
    })
    toast.success(`${product.brand} ${denom.label} (${region}) added to cart`)
  }

  return (
    <Card className="overflow-hidden border-white/10 bg-white/5 backdrop-blur transition hover:border-white/25">
      <div className={`relative bg-gradient-to-br ${product.gradient} p-5`}>
        {product.badge && (
          <Badge className="absolute right-3 top-3 bg-black/40 text-white hover:bg-black/40">
            {product.badge}
          </Badge>
        )}
        <p className="text-xs font-semibold uppercase tracking-widest text-white/70">
          {product.brand}
        </p>
        <p className="mt-1 text-2xl font-extrabold text-white">{product.name}</p>
      </div>
      <CardContent className="space-y-4 p-5">
        <p className="text-sm text-slate-400">{product.description}</p>

        <div className="space-y-1.5">
          <label className="text-xs font-medium uppercase tracking-wide text-slate-500">
            Region
          </label>
          <Select value={region} onValueChange={setRegion}>
            <SelectTrigger className="border-white/10 bg-white/5 text-white">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {product.regions.map((r) => (
                <SelectItem key={r} value={r}>
                  {r}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        <div className="space-y-1.5">
          <label className="text-xs font-medium uppercase tracking-wide text-slate-500">
            Amount
          </label>
          <div className="flex flex-wrap gap-2">
            {product.denominations.map((d) => (
              <button
                key={d.label}
                onClick={() => setDenom(d)}
                className={`rounded-lg border px-3 py-1.5 text-sm font-medium transition ${
                  denom.label === d.label
                    ? 'border-indigo-500 bg-indigo-500/20 text-white'
                    : 'border-white/10 bg-white/5 text-slate-300 hover:border-white/30'
                }`}
              >
                {d.label}
              </button>
            ))}
          </div>
        </div>

        <div className="flex items-center justify-between pt-1">
          <div>
            <p className="text-xs text-slate-500">Price</p>
            <p className="text-xl font-bold text-white">{formatPrice(denom.price)}</p>
          </div>
          <Button onClick={handleAdd} className="bg-indigo-600 text-white hover:bg-indigo-500">
            <ShoppingCart className="mr-1.5 h-4 w-4" />
            Add
          </Button>
        </div>
      </CardContent>
    </Card>
  )
}
