import { useState, useEffect, useCallback } from 'react'
import useInView from '../hooks/useInView'

const reviews = [
  {
    name: 'Rajesh Kumar',
    event: 'Daughter\'s Wedding Reception',
    text: 'We hosted my daughter\'s wedding reception here and were very happy with the experience. The hall was well-decorated, the food was good, and parking was convenient for our guests. Staff was cooperative throughout.',
    rating: 5,
  },
  {
    name: 'Priya Sharma',
    event: 'Engagement Ceremony',
    text: 'Booked this venue for my engagement. The hall looked beautiful with the decoration setup. Food quality was excellent — our guests complimented the paneer and dal makhani. Would definitely recommend.',
    rating: 5,
  },
  {
    name: 'Amit Singh',
    event: 'Birthday Party',
    text: 'Had my son\'s first birthday here. Good space for about 100 guests. Sound system worked well, AC kept the hall comfortable. The team helped with the setup. Value for money venue.',
    rating: 4,
  },
  {
    name: 'Sunita Aggarwal',
    event: 'Family Gathering',
    text: 'We organized a family get-together here. The hall was clean and spacious. Catering service was prompt and the food tasted home-like. The bridal room came in handy for the ladies to freshen up.',
    rating: 4,
  },
]

export default function Testimonials() {
  const [current, setCurrent] = useState(0)
  const [ref, inView] = useInView()

  const next = useCallback(() => setCurrent((c) => (c + 1) % reviews.length), [])
  const prev = useCallback(() => setCurrent((c) => (c - 1 + reviews.length) % reviews.length), [])

  useEffect(() => {
    const timer = setInterval(next, 5000)
    return () => clearInterval(timer)
  }, [next])

  return (
    <section id="testimonials" className="relative py-20 md:py-28 bg-warm overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(201,149,60,0.04)_0%,transparent_60%)]" />

      <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div
          ref={ref}
          className={`text-center mb-14 transition-all duration-700 ${
            inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}
        >
          <span className="text-gold text-xs tracking-[0.25em] uppercase mb-4 block">Testimonials</span>
          <h2 className="text-4xl md:text-5xl font-serif text-charcoal mb-4">What Our Guests Say</h2>
          <div className="w-16 h-px bg-gradient-to-r from-transparent via-gold to-transparent mx-auto mb-6" />
          <p className="text-charcoal/50 max-w-xl mx-auto text-lg leading-relaxed">
            Real feedback from events hosted at Aggarwal Banquet.
          </p>
        </div>

        <div className="relative bg-white rounded-sm shadow-[0_4px_24px_rgba(45,24,16,0.06)] border border-warm-dark/20 p-8 md:p-12">
          <div className="absolute top-8 left-8 text-gold/10">
            <svg className="w-16 h-16" fill="currentColor" viewBox="0 0 24 24">
              <path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10h-9.983zm-14.017 0v-7.391c0-5.704 3.748-9.57 9-10.609l.996 2.151c-2.433.917-3.996 3.638-3.996 5.849h3.983v10h-9.983z" />
            </svg>
          </div>

          <div className="relative">
            <div className="min-h-[160px] flex flex-col justify-between">
              <p className="text-charcoal/60 leading-relaxed text-lg italic mb-8">
                &ldquo;{reviews[current].text}&rdquo;
              </p>
              <div className="flex items-center justify-between flex-wrap gap-4">
                <div>
                  <div className="flex gap-1 mb-2">
                    {Array.from({ length: 5 }, (_, i) => (
                      <svg
                        key={i}
                        className={`w-4 h-4 ${i < reviews[current].rating ? 'text-gold' : 'text-warm-dark/30'}`}
                        fill="currentColor"
                        viewBox="0 0 20 20"
                      >
                        <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                      </svg>
                    ))}
                  </div>
                  <p className="font-serif text-charcoal">{reviews[current].name}</p>
                  <p className="text-charcoal/40 text-sm">{reviews[current].event}</p>
                </div>
              </div>
            </div>
          </div>

          <div className="flex items-center justify-between mt-8 pt-6 border-t border-warm-dark/20">
            <div className="flex gap-2">
              {reviews.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setCurrent(i)}
                  className={`transition-all duration-500 rounded-full ${
                    i === current ? 'w-6 h-2 bg-gold' : 'w-2 h-2 bg-warm-dark/40 hover:bg-warm-dark/60'
                  }`}
                  aria-label={`Go to review ${i + 1}`}
                />
              ))}
            </div>
            <div className="flex gap-2">
              <button
                onClick={prev}
                className="w-9 h-9 border border-warm-dark/30 rounded-sm text-charcoal/40 hover:text-gold hover:border-gold/50 transition-all flex items-center justify-center"
                aria-label="Previous review"
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeWidth={1.5} d="M15 19l-7-7 7-7" />
                </svg>
              </button>
              <button
                onClick={next}
                className="w-9 h-9 border border-warm-dark/30 rounded-sm text-charcoal/40 hover:text-gold hover:border-gold/50 transition-all flex items-center justify-center"
                aria-label="Next review"
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeWidth={1.5} d="M9 5l7 7-7 7" />
                </svg>
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
