export default function Hero() {
  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
    >
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat scale-110 animate-[float_12s_ease-in-out_infinite]"
        style={{ backgroundImage: "url('/unnamed.webp')" }}
      />
      <div className="absolute inset-0 bg-gradient-to-b from-charcoal/80 via-charcoal/60 to-maroon/85" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(201,149,60,0.08)_0%,transparent_70%)]" />

      <div className="absolute inset-0 opacity-30">
        <div className="absolute top-1/4 left-1/4 w-64 h-64 border border-gold/10 rounded-full" />
        <div className="absolute top-1/3 right-1/4 w-48 h-48 border border-gold/10 rounded-full" />
        <div className="absolute bottom-1/4 left-1/3 w-80 h-80 border border-gold/10 rounded-full" />
      </div>

      <div className="relative z-10 text-center px-4 max-w-4xl mx-auto">
        <div className="animate-fade-in">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 border border-gold/20 rounded-full text-gold-light/60 text-xs tracking-[0.25em] uppercase mb-8 backdrop-blur-sm bg-gold/5">
            <span className="w-1.5 h-1.5 rounded-full bg-gold animate-pulse" />
            Nilothi, New Delhi
          </div>
        </div>

        <h1 className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-serif text-gold-light mb-4 tracking-wide leading-tight animate-slide-up">
          Aggarwal
          <br />
          <span className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl text-warm-dark/80">
            Banquet
          </span>
        </h1>

        <div className="w-24 h-px bg-gradient-to-r from-transparent via-gold to-transparent mx-auto mb-8 animate-scale-in" />

        <p className="text-lg md:text-xl text-warm-dark/60 font-light mb-12 tracking-wide max-w-xl mx-auto leading-relaxed animate-fade-in">
          Your Trusted Venue for Celebrations in Nilothi
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center animate-fade-in">
          <a
            href="#contact"
            className="group relative inline-flex items-center justify-center gap-2 px-8 py-3.5 bg-gold text-charcoal font-semibold tracking-wider uppercase text-sm rounded-sm overflow-hidden transition-all duration-300 hover:shadow-[0_0_30px_rgba(201,149,60,0.3)]"
          >
            <span className="relative z-10">Book Your Event</span>
            <svg className="relative z-10 w-4 h-4 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </svg>
            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-700" />
          </a>
          <a
            href="#details"
            className="group inline-flex items-center justify-center gap-2 px-8 py-3.5 border border-warm-dark/30 text-warm-dark/80 hover:text-gold-light hover:border-gold/50 transition-all duration-300 rounded-sm text-sm tracking-wider uppercase"
          >
            Explore More
            <svg className="w-4 h-4 group-hover:translate-y-0.5 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
            </svg>
          </a>
        </div>
      </div>

      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-gold-light/40">
        <span className="text-[10px] tracking-[0.3em] uppercase">Scroll</span>
        <div className="w-px h-8 bg-gradient-to-b from-gold-light/40 to-transparent animate-bounce" />
      </div>
    </section>
  )
}
