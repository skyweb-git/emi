import { BrandCollage } from './components/BrandCollage.tsx'
import { BrandStrip } from './components/BrandStrip.tsx'
import { Footer } from './components/Footer.tsx'
import { Journey } from './components/Journey.tsx'
import { MenuBar } from './components/MenuBar.tsx'
import { ProductCollage } from './components/ProductCollage.tsx'
import { Spotlight } from './components/Spotlight.tsx'
import { Statistics } from './components/Statistics.tsx'

export default function App() {
  return (
    <div className="page" id="top">
      <header>
        <BrandStrip />
        <MenuBar />
      </header>
      <Spotlight />
      <main className="stage">
        <ProductCollage />
        <BrandCollage />
      </main>
      <Statistics />
      <Journey />
      <Footer />
    </div>
  )
}
