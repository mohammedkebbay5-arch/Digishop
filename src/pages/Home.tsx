import { CartProvider } from '@/context/CartContext'
import { Header } from '@/sections/Header'
import { Hero } from '@/sections/Hero'
import { Catalog } from '@/sections/Catalog'
import { HowItWorks } from '@/sections/HowItWorks'
import { OrdersSection } from '@/components/OrdersSection'
import { Footer } from '@/sections/Footer'
import { Toaster } from '@/components/ui/sonner'

export default function Home() {
  return (
    <CartProvider>
      <div className="min-h-screen bg-[#0b0e1a] text-slate-100 antialiased">
        <Header />
        <main>
          <Hero />
          <Catalog />
          <HowItWorks />
          <OrdersSection />
        </main>
        <Footer />
        <Toaster theme="dark" position="bottom-right" />
      </div>
    </CartProvider>
  )
}
