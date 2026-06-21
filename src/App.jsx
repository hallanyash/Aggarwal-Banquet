import { useState } from 'react'
import Loader from './components/Loader'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Details from './components/Details'
import Ambiance from './components/Ambiance'
import Gallery from './components/Gallery'
import Contact from './components/Contact'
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
      <Contact />
      <Footer />
    </>
  )
}

export default App
