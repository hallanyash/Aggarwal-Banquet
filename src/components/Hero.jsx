export default function Hero() {
  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
    >
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: "url('/unnamed.webp')" }}
      />
      <div className="absolute inset-0 bg-gradient-to-b from-charcoal/70 via-charcoal/60 to-maroon/80" />

      <div className="relative z-10 text-center px-4 max-w-4xl mx-auto animate-fade-in">
        <h1 className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-serif text-gold-light mb-6 tracking-wide leading-tight">
          Aggarwal Banquet
        </h1>
        <div className="w-32 h-0.5 bg-gold mx-auto mb-8" />
        <p className="text-xl md:text-2xl text-warm-dark/80 font-light mb-12 tracking-wide">
          Where Every Celebration Becomes a Timeless Memory
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <a
            href="#contact"
            className="inline-block px-10 py-4 bg-gold text-charcoal font-semibold tracking-wider uppercase text-sm hover:bg-gold-light transition-all duration-300 rounded-sm"
          >
            Book Your Event
          </a>
          <a
            href="#details"
            className="inline-block px-10 py-4 border border-warm-dark/40 text-warm-dark hover:bg-warm-dark/10 transition-all duration-300 rounded-sm tracking-wider uppercase text-sm"
          >
            Explore More
          </a>
        </div>
      </div>

      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 animate-bounce">
        <svg className="w-6 h-6 text-gold-light/60" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
        </svg>
      </div>
    </section>
  )
}
