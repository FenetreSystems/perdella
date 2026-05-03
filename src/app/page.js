import Header from '@/components/Header'
import Hero from '@/components/Hero'
import StatsStrip from '@/components/StatsStrip'
import Products from '@/components/Products'
import MainProduct from '@/components/MainProduct'
import BrandValue from '@/components/BrandValue'
import Materials from '@/components/Materials'
import Process from '@/components/Process'
import Applications from '@/components/Applications'
import ServiceAreas from '@/components/ServiceAreas'
import Reviews from '@/components/Reviews'
import FAQ from '@/components/FAQ'
import Dealer from '@/components/Dealer'
import FinalCTA from '@/components/FinalCTA'
import Footer from '@/components/Footer'
import MobileBottomBar from '@/components/MobileBottomBar'

export default function Home() {
  return (
    <main className="pb-mobile">
      <Header />
      <Hero />
      <StatsStrip />
      <Products />
      <MainProduct />
      <BrandValue />
      <Materials />
      <Process />
      <Applications />
      <ServiceAreas />
      <Reviews />
      <FAQ />
      <Dealer />
      <FinalCTA />
      <Footer />
      <MobileBottomBar />
    </main>
  )
}
