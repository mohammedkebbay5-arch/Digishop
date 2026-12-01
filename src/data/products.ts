export interface Denomination {
  label: string
  price: number
}

export interface Product {
  id: string
  brand: string
  name: string
  description: string
  /** Tailwind gradient classes for the card banner */
  gradient: string
  /** Accent color used for highlights (hex) */
  accent: string
  badge?: string
  regions: string[]
  denominations: Denomination[]
}

export const PRODUCTS: Product[] = [
  {
    id: 'psn',
    brand: 'PlayStation',
    name: 'PSN Card',
    description: 'Top up your PlayStation Network wallet for games, add-ons and PS Plus.',
    gradient: 'from-blue-700 via-blue-600 to-indigo-600',
    accent: '#3b82f6',
    badge: 'Best seller',
    regions: ['US', 'EU', 'UK', 'Global'],
    denominations: [
      { label: '$10', price: 10.49 },
      { label: '$20', price: 20.79 },
      { label: '$50', price: 50.99 },
      { label: '$100', price: 101.49 },
    ],
  },
  {
    id: 'xbox',
    brand: 'Xbox',
    name: 'Xbox Gift Card',
    description: 'Add credit to your Microsoft account for games, movies and Game Pass.',
    gradient: 'from-green-700 via-emerald-600 to-teal-600',
    accent: '#22c55e',
    badge: 'Best seller',
    regions: ['US', 'EU', 'UK', 'Global'],
    denominations: [
      { label: '$10', price: 10.49 },
      { label: '$15', price: 15.69 },
      { label: '$25', price: 25.89 },
      { label: '$50', price: 50.99 },
    ],
  },
  {
    id: 'eshop',
    brand: 'Nintendo',
    name: 'eShop Card',
    description: 'Nintendo eShop credit for Switch games and DLC, delivered instantly.',
    gradient: 'from-red-600 via-rose-600 to-orange-500',
    accent: '#ef4444',
    regions: ['US', 'EU', 'UK'],
    denominations: [
      { label: '$10', price: 10.49 },
      { label: '$20', price: 20.79 },
      { label: '$35', price: 35.95 },
      { label: '$50', price: 50.99 },
    ],
  },
  {
    id: 'steam',
    brand: 'Steam',
    name: 'Steam Wallet Code',
    description: 'Fund your Steam Wallet for the world\'s biggest PC game library.',
    gradient: 'from-slate-800 via-slate-700 to-slate-600',
    accent: '#94a3b8',
    regions: ['Global', 'EU', 'LATAM'],
    denominations: [
      { label: '$5', price: 5.29 },
      { label: '$10', price: 10.49 },
      { label: '$20', price: 20.79 },
      { label: '$50', price: 50.99 },
    ],
  },
  {
    id: 'roblox',
    brand: 'Roblox',
    name: 'Roblox Card',
    description: 'Robux credit for the world\'s most popular gaming platform.',
    gradient: 'from-neutral-800 via-neutral-700 to-stone-600',
    accent: '#e7e5e4',
    regions: ['Global'],
    denominations: [
      { label: '$10', price: 10.49 },
      { label: '$25', price: 25.89 },
      { label: '$50', price: 50.99 },
    ],
  },
  {
    id: 'vbucks',
    brand: 'Epic Games',
    name: 'Fortnite V-Bucks Card',
    description: 'V-Bucks for Battle Pass, skins and cosmetics across all platforms.',
    gradient: 'from-violet-700 via-purple-600 to-fuchsia-600',
    accent: '#a855f7',
    badge: 'New',
    regions: ['Global'],
    denominations: [
      { label: '1,000 V-Bucks', price: 8.99 },
      { label: '2,800 V-Bucks', price: 22.49 },
      { label: '5,000 V-Bucks', price: 36.99 },
      { label: '13,500 V-Bucks', price: 89.99 },
    ],
  },
]

export interface CartLine {
  key: string
  productId: string
  productName: string
  brand: string
  region: string
  denominationLabel: string
  price: number
  quantity: number
}

export interface OrderItem extends CartLine {
  code: string
}

export interface Order {
  id: string
  email: string
  date: string
  items: OrderItem[]
  total: number
}

export function generateCode(): string {
  const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789'
  const seg = () =>
    Array.from({ length: 4 }, () => chars[Math.floor(Math.random() * chars.length)]).join('')
  return `${seg()}-${seg()}-${seg()}-${seg()}`
}

export function formatPrice(n: number): string {
  return `$${n.toFixed(2)}`
}
