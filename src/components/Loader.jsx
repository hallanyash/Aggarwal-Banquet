import { useEffect, useState } from 'react'

export default function Loader({ onFinish }) {
  const [fadeOut, setFadeOut] = useState(false)

  useEffect(() => {
    const timer = setTimeout(() => {
      setFadeOut(true)
      setTimeout(onFinish, 600)
    }, 2500)
    return () => clearTimeout(timer)
  }, [onFinish])

  return (
    <div
      className={`fixed inset-0 z-50 flex flex-col items-center justify-center bg-gradient-to-br from-charcoal via-maroon to-charcoal transition-opacity duration-700 ${
        fadeOut ? 'opacity-0' : 'opacity-100'
      }`}
    >
      <div className="text-center">
        <h1 className="text-5xl md:text-7xl font-serif text-gold-light mb-4 tracking-wide">
          Aggarwal Banquet
        </h1>
        <div className="w-24 h-0.5 bg-gold mx-auto mb-6" />
        <p className="text-warm-dark/70 text-lg font-light tracking-wider">
          Celebrating Moments, Creating Memories
        </p>
      </div>

      <div className="mt-14">
        <div className="w-10 h-10 border-2 border-gold/20 border-t-gold rounded-full animate-spin" />
      </div>

      <div className="absolute bottom-12 text-gold/40 text-sm tracking-widest uppercase animate-pulse">
        Loading
      </div>
    </div>
  )
}
