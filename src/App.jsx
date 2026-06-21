import { useState } from 'react'
import Loader from './components/Loader'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Details from './components/Details'
import Ambiance from './components/Ambiance'
import Gallery from './components/Gallery'
import Testimonials from './components/Testimonials'
import Booking from './components/Booking'
import Brochure from './components/Brochure'
import FAQ from './components/FAQ'
import Contact from './components/Contact'
import WhatsApp from './components/WhatsApp'
import Footer from './components/Footer'

function App() {
  const [loading, setLoading] = useState(true)

  if (loading) return <Loader onFinish={() => setLoading(false)} />

  return (
    <>
      <Navbar />
      <Hero />
      <Details />
      <Ambiance />
      <Gallery />
      <Testimonials />
      <Booking />
      <Brochure />
      <FAQ />
      <Contact />
      <WhatsApp />
      <Footer />
    </>
  )
}

export default App
