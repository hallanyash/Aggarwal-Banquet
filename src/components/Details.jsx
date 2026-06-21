const features = [
  {
    title: 'Spacious Hall',
    desc: 'Our banquet hall comfortably accommodates up to 200 guests. Flexible seating arrangements available — theatre-style, banquet rounds, or family-style dining.',
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
      </svg>
    ),
  },
  {
    title: 'In-House Catering',
    desc: 'We provide catered meals featuring North Indian, Punjabi, and Mughlai dishes — both vegetarian and non-vegetarian. Customizable menu on request.',
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
      </svg>
    ),
  },
  {
    title: 'In-House Decor',
    desc: 'Our decoration team handles floral arrangements, stage backdrop, and lighting setups. Theme-based decor available for weddings and special events.',
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z" />
      </svg>
    ),
  },
  {
    title: 'Facilities',
    desc: 'Air-conditioned hall, quality sound system with mics, parking for cars and two-wheelers, dedicated bridal room, and generator backup.',
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z" />
      </svg>
    ),
  },
]

const events = [
  'Weddings & Receptions',
  'Engagement Ceremonies',
  'Birthday Parties',
  'Anniversary Celebrations',
  'Corporate Meetings',
  'Social Gatherings',
]

import useInView from '../hooks/useInView'

export default function Details() {
  const [ref, inView] = useInView()

  return (
    <section id="details" className="relative py-20 md:py-28 bg-gradient-to-b from-warm to-white overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(201,149,60,0.04)_0%,transparent_60%)]" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div
          ref={ref}
          className={`text-center mb-16 transition-all duration-700 ${
            inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}
        >
          <span className="text-gold text-xs tracking-[0.25em] uppercase mb-4 block">Why Choose Us</span>
          <h2 className="text-4xl md:text-5xl font-serif text-charcoal mb-4">Everything You Need</h2>
          <div className="w-16 h-px bg-gradient-to-r from-transparent via-gold to-transparent mx-auto mb-6" />
          <p className="text-charcoal/50 max-w-2xl mx-auto text-lg leading-relaxed">
            Aggarwal Banquet is a trusted venue in Nilothi for weddings, family gatherings, and
            corporate events. We focus on good service, quality food, and a comfortable experience.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-6 mb-20">
          {features.map((f, i) => (
            <div
              key={i}
              className="group relative bg-white p-8 rounded-sm border border-warm-dark/30 transition-all duration-500 hover:shadow-[0_8px_40px_rgba(45,24,16,0.08)] hover:-translate-y-1"
            >
              <div className="flex items-start gap-5">
                <div className="shrink-0 w-12 h-12 rounded-sm bg-gradient-to-br from-gold/10 to-gold/5 border border-gold/20 flex items-center justify-center text-gold group-hover:from-gold group-hover:to-gold-dark group-hover:text-white transition-all duration-500">
                  {f.icon}
                </div>
                <div>
                  <h3 className="text-lg font-serif text-charcoal mb-2 group-hover:text-gold transition-colors duration-300">{f.title}</h3>
                  <p className="text-charcoal/50 leading-relaxed text-sm">{f.desc}</p>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="relative bg-gradient-to-br from-charcoal to-[#1a0f0a] rounded-sm p-10 md:p-14 overflow-hidden">
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(201,149,60,0.06)_0%,transparent_60%)]" />
          <div className="relative">
            <div className="text-center mb-10">
              <span className="text-gold/60 text-xs tracking-[0.25em] uppercase mb-3 block">Our Expertise</span>
              <h3 className="text-3xl md:text-4xl font-serif text-gold-light mb-3">Events We Host</h3>
              <div className="w-12 h-px bg-gradient-to-r from-transparent via-gold/50 to-transparent mx-auto" />
            </div>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
              {events.map((e, i) => (
                <div
                  key={i}
                  className="text-center py-3.5 px-3 border border-gold/10 rounded-sm text-warm-dark/60 hover:text-gold-light hover:border-gold/30 transition-all duration-300 cursor-default bg-white/[0.02]"
                >
                  <span className="text-sm tracking-wide">{e}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
