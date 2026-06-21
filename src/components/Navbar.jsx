import { useState, useEffect } from 'react'

const navLinks = [
  { label: 'Home', href: '#hero' },
  { label: 'Details', href: '#details' },
  { label: 'Ambiance', href: '#ambiance' },
  { label: 'Gallery', href: '#gallery' },
  { label: 'Reviews', href: '#testimonials' },
  { label: 'Book', href: '#booking' },
  { label: 'Brochure', href: '#brochure' },
  { label: 'Contact', href: '#contact' },
]

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-40 transition-all duration-500 ${
        scrolled
          ? 'bg-charcoal/90 backdrop-blur-xl shadow-[0_1px_0_rgba(201,149,60,0.1)]'
          : 'bg-gradient-to-b from-black/30 to-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 md:h-20">
          <a href="#hero" className="group font-serif text-xl md:text-2xl tracking-wide">
            <span className="bg-gradient-to-r from-gold-light to-gold bg-clip-text text-transparent">
              Aggarwal
            </span>
            <span className="text-warm-dark/80 group-hover:text-gold-light transition-colors duration-300">
              {' '}Banquet
            </span>
          </a>

          <div className="hidden md:flex items-center gap-1">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="relative px-3 py-2 text-sm tracking-wider uppercase text-warm-dark/70 hover:text-gold-light transition-colors duration-300 group"
              >
                {link.label}
                <span className="absolute bottom-0 left-3 right-3 h-px bg-gold-light scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left" />
              </a>
            ))}
          </div>

          <button
            className="md:hidden text-warm-dark/80 p-2"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label="Toggle menu"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              {mobileOpen ? (
                <path strokeLinecap="round" strokeWidth={1.5} d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path strokeLinecap="round" strokeWidth={1.5} d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>
        </div>
      </div>

      <div
        className={`md:hidden overflow-hidden transition-all duration-400 ${
          mobileOpen ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'
        }`}
      >
        <div className="bg-charcoal/95 backdrop-blur-xl border-t border-gold/10 px-4 py-3 space-y-1">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setMobileOpen(false)}
              className="block px-4 py-3 text-warm-dark/70 hover:text-gold-light hover:bg-gold/5 rounded-sm transition-all text-sm tracking-wider uppercase"
            >
              {link.label}
            </a>
          ))}
        </div>
      </div>
    </nav>
  )
}
