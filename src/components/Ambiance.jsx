const ambianceItems = [
  {
    img: '/unnamed%20(1).webp',
    title: 'Grand Banquet Hall',
    desc: 'Our magnificent banquet hall features high ceilings adorned with exquisite chandeliers, creating an atmosphere of pure elegance. The warm lighting and tasteful decor provide the perfect backdrop for your special day.',
  },
  {
    img: '/unnamed%20(3).webp',
    title: 'Elegant Dining Area',
    desc: 'Experience fine dining in our beautifully appointed dining space. With meticulous attention to detail, every table setting reflects our commitment to excellence and your comfort.',
  },
  {
    img: '/unnamed%20(5).webp',
    title: 'Beautiful Stage Setup',
    desc: 'Our professionally designed stage area becomes the centerpiece of your celebration. Adorned with fresh flowers and dramatic lighting, it sets the perfect scene for your ceremonies.',
  },
  {
    img: '/unnamed%20(7).webp',
    title: 'Lush Green Surroundings',
    desc: 'Nestled in a serene location, our venue offers beautifully maintained outdoor spaces. The perfect setting for pre-event photography, evening gatherings, and memorable moments.',
  },
]

import useInView from '../hooks/useInView'

export default function Ambiance() {
  const [ref, inView] = useInView()

  return (
    <section id="ambiance" className="py-20 md:py-28 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div
          ref={ref}
          className={`text-center mb-16 transition-all duration-700 ${
            inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}
        >
          <h2 className="text-4xl md:text-5xl font-serif text-charcoal mb-4">The Ambiance</h2>
          <div className="w-16 h-0.5 bg-gold mx-auto mb-6" />
          <p className="text-charcoal/60 max-w-2xl mx-auto text-lg leading-relaxed">
            Step into a world of elegance and charm. Every corner of Aggarwal Banquet is designed
            to make your celebration truly magical.
          </p>
        </div>

        <div className="space-y-20">
          {ambianceItems.map((item, i) => (
            <div
              key={i}
              className={`flex flex-col ${
                i % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'
              } gap-8 md:gap-12 items-center`}
            >
              <div className="flex-1 w-full">
                <img
                  src={item.img}
                  alt={item.title}
                  className="w-full h-72 md:h-96 object-cover rounded-sm shadow-lg"
                  loading={i > 1 ? 'lazy' : undefined}
                />
              </div>
              <div className="flex-1 w-full text-center md:text-left">
                <div className="max-w-md mx-auto md:mx-0">
                  <div className={`w-10 h-0.5 bg-gold mb-6 ${i % 2 === 0 ? '' : 'md:ml-0 mx-auto md:mx-0'}`} />
                  <h3 className="text-3xl font-serif text-charcoal mb-4">{item.title}</h3>
                  <p className="text-charcoal/60 leading-relaxed text-lg">{item.desc}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
