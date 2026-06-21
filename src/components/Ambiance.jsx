const ambianceItems = [
  {
    img: '/unnamed%20(1).webp',
    title: 'Main Banquet Hall',
    desc: 'Our carpeted hall features a dedicated stage, warm lighting, and comfortable seating for up to 200 guests. The space can be arranged in multiple layouts — theatre-style, banquet rounds, or family dining.',
  },
  {
    img: '/unnamed%20(3).webp',
    title: 'Dining Area',
    desc: 'A separate dining space with serving counters. We offer both sit-down dining and buffet-style arrangements. Clean, well-lit, and serviced by our in-house catering team.',
  },
  {
    img: '/unnamed%20(5).webp',
    title: 'Stage & Setup',
    desc: 'A well-designed stage with backdrop decoration suitable for wedding ceremonies, stage programs, and performances. Sound system with cordless microphones included.',
  },
  {
    img: '/unnamed%20(7).webp',
    title: 'Location & Access',
    desc: 'Situated in a quiet residential area of Nilothi with easy access from the main road. Plenty of natural light during daytime events. Close to local markets and public transport.',
  },
]

import useInView from '../hooks/useInView'

export default function Ambiance() {
  const [ref, inView] = useInView()

  return (
    <section id="ambiance" className="relative py-20 md:py-28 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div
          ref={ref}
          className={`text-center mb-16 transition-all duration-700 ${
            inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}
        >
          <span className="text-gold text-xs tracking-[0.25em] uppercase mb-4 block">Our Spaces</span>
          <h2 className="text-4xl md:text-5xl font-serif text-charcoal mb-4">The Ambiance</h2>
          <div className="w-16 h-px bg-gradient-to-r from-transparent via-gold to-transparent mx-auto mb-6" />
          <p className="text-charcoal/50 max-w-2xl mx-auto text-lg leading-relaxed">
            From the main hall to the dining area, every space is kept clean, well-maintained, and
            ready for your celebration.
          </p>
        </div>

        <div className="space-y-24">
          {ambianceItems.map((item, i) => (
            <div
              key={i}
              className={`flex flex-col ${
                i % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'
              } gap-10 md:gap-16 items-center group`}
            >
              <div className="flex-1 w-full">
                <div className="relative">
                  <div className={`absolute -inset-2 bg-gradient-to-br from-gold/10 to-transparent rounded-sm ${
                    i % 2 === 0 ? '-rotate-1' : 'rotate-1'
                  }`} />
                  <img
                    src={item.img}
                    alt={item.title}
                    className="relative w-full h-72 md:h-96 object-cover rounded-sm shadow-lg group-hover:shadow-xl transition-shadow duration-500"
                    loading={i > 1 ? 'lazy' : undefined}
                  />
                </div>
              </div>
              <div className="flex-1 w-full text-center md:text-left">
                <div className="max-w-md mx-auto md:mx-0">
                  <span className="text-gold/40 text-sm font-mono">0{i + 1}</span>
                  <div className={`w-10 h-px bg-gold/60 mb-4 mt-2 ${i % 2 === 0 ? '' : 'md:ml-0 mx-auto md:mx-0'}`} />
                  <h3 className="text-2xl md:text-3xl font-serif text-charcoal mb-4">{item.title}</h3>
                  <p className="text-charcoal/50 leading-relaxed">{item.desc}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
