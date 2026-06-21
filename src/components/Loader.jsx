import { useEffect, useState } from 'react'

export default function Loader({ onFinish }) {
  const [fadeOut, setFadeOut] = useState(false)

  useEffect(() => {
    const timer = setTimeout(() => {
      setFadeOut(true)
      setTimeout(onFinish, 700)
    }, 2600)
    return () => clearTimeout(timer)
  }, [onFinish])

  return (
    <div
      className={`fixed inset-0 z-50 flex flex-col items-center justify-center bg-gradient-to-br from-[#1a0f0a] via-[#2D1810] to-[#1a0f0a] transition-all duration-700 ${
        fadeOut ? 'opacity-0 scale-105' : 'opacity-100 scale-100'
      }`}
    >
      <div className="relative">
        <div className="absolute inset-0 bg-gold/5 blur-3xl rounded-full animate-pulse" />
        <div className="relative text-center">
          <h1 className="text-5xl md:text-7xl font-serif text-gold-light mb-4 tracking-wide">
            Aggarwal Banquet
          </h1>
          <div className="w-20 h-px bg-gradient-to-r from-transparent via-gold to-transparent mx-auto mb-5" />
          <p className="text-warm-dark/50 text-base font-light tracking-[0.2em] uppercase">
            Celebrating Moments, Creating Memories
          </p>
        </div>
      </div>

      <div className="mt-16 relative">
        <div className="w-12 h-12 border border-gold/20 rounded-full flex items-center justify-center">
          <div className="w-8 h-8 border-2 border-transparent border-t-gold border-r-gold/60 rounded-full animate-spin" />
        </div>
      </div>

      <div className="absolute bottom-12 flex gap-1.5">
        {[0, 1, 2].map((i) => (
          <div
            key={i}
            className="w-1.5 h-1.5 rounded-full bg-gold/40 animate-bounce"
            style={{ animationDelay: `${i * 0.15}s`, animationDuration: '1.2s' }}
          />
        ))}
      </div>
    </div>
  )
}
