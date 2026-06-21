const features = [
  {
    title: 'Grand Capacity',
    desc: 'Spacious hall accommodating up to 500+ guests with elegant seating arrangements for weddings, receptions, and grand celebrations.',
    icon: (
      <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
      </svg>
    ),
  },
  {
    title: 'In-House Catering',
    desc: 'Exquisite multi-cuisine menu crafted by expert chefs. From traditional Indian delicacies to continental favorites, we serve it all.',
    icon: (
      <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
      </svg>
    ),
  },
  {
    title: 'Elegant Decor',
    desc: 'Beautifully themed decoration setups tailored to your taste. Floral arrangements, lighting, and stage design included.',
    icon: (
      <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z" />
      </svg>
    ),
  },
  {
    title: 'Premium Facilities',
    desc: 'State-of-the-art sound system, air-conditioned halls, ample parking space, and dedicated bridal rooms for your comfort.',
    icon: (
      <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z" />
      </svg>
    ),
  },
]

const events = [
  'Weddings & Receptions',
  'Engagement Ceremonies',
  'Birthday Parties',
  'Corporate Events',
  'Social Gatherings',
  'Festival Celebrations',
]

import useInView from '../hooks/useInView'

export default function Details() {
  const [ref, inView] = useInView()

  return (
    <section id="details" className="py-20 md:py-28 bg-warm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div
          ref={ref}
          className={`text-center mb-16 transition-all duration-700 ${
            inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}
        >
          <h2 className="text-4xl md:text-5xl font-serif text-charcoal mb-4">Why Choose Us</h2>
          <div className="w-16 h-0.5 bg-gold mx-auto mb-6" />
          <p className="text-charcoal/60 max-w-2xl mx-auto text-lg leading-relaxed">
            At Aggarwal Banquet, we transform your special occasions into unforgettable experiences
            with our premium services and warm hospitality.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8 mb-20">
          {features.map((f, i) => (
            <div
              key={i}
              className="bg-white p-8 rounded-sm shadow-sm hover:shadow-lg transition-shadow duration-300 border border-warm-dark/30 group"
            >
              <div className="text-gold mb-4 group-hover:scale-110 transition-transform duration-300">
                {f.icon}
              </div>
              <h3 className="text-xl font-serif text-charcoal mb-3">{f.title}</h3>
              <p className="text-charcoal/60 leading-relaxed">{f.desc}</p>
            </div>
          ))}
        </div>

        <div className="bg-charcoal rounded-sm p-10 md:p-14">
          <div className="text-center mb-10">
            <h3 className="text-3xl md:text-4xl font-serif text-gold-light mb-3">Events We Host</h3>
            <div className="w-12 h-0.5 bg-gold mx-auto" />
          </div>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
            {events.map((e, i) => (
              <div
                key={i}
                className="text-center py-4 px-2 border border-gold/20 rounded-sm text-warm-dark/80 hover:text-gold-light hover:border-gold/50 transition-all duration-300"
              >
                <span className="text-sm tracking-wide">{e}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
