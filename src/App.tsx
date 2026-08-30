import { Header } from './components/Header'
import { FloatingBookButton } from './components/FloatingBookButton'
import { Hero } from './components/Hero'
import { SobreLuna } from './components/SobreLuna'
import { HeroServicios } from './components/HeroServicios'
import { Catalogo } from './components/Catalogo'
import { TrabajosLoop } from './components/TrabajosLoop'
import { DetallePrecision } from './components/DetallePrecision'
import { Testimonios } from './components/Testimonios'
import { CTAFinal } from './components/CTAFinal'
import { Ubicacion } from './components/Ubicacion'
import { Footer } from './components/Footer'

function App() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <SobreLuna />
        <HeroServicios />
        <Catalogo />
        <TrabajosLoop />
        <DetallePrecision />
        <Testimonios />
        <CTAFinal />
        <Ubicacion />
      </main>
      <Footer />
      <FloatingBookButton />
    </>
  )
}

export default App
