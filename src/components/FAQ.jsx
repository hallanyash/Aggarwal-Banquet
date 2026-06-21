import { useState } from 'react'
import useInView from '../hooks/useInView'

const faqs = [
  {
    q: 'What types of events do you host?',
    a: 'We host weddings, receptions, engagement ceremonies, birthday parties, anniversary celebrations, corporate meetings, and social gatherings. The hall works well for both intimate family events and larger group functions.',
  },
  {
    q: 'What is the maximum guest capacity?',
    a: 'Our hall can comfortably accommodate up to 200 guests. For smaller events, we can arrange seating layouts that suit your guest count. The space is suitable for both seated dinners and standing receptions.',
  },
  {
    q: 'Do you provide in-house catering?',
    a: 'Yes, we have in-house catering with a menu featuring North Indian, Punjabi, and Mughlai dishes. Both vegetarian and non-vegetarian options are available. The menu can be customized based on your preferences and budget.',
  },
  {
    q: 'What facilities are available at the venue?',
    a: 'We provide an air-conditioned hall, sound system with cordless microphones, parking for cars and two-wheelers, a dedicated bridal room, and generator backup. In-house decoration services are also available at additional cost.',
  },
  {
    q: 'Is parking available for guests?',
    a: 'Yes, we have parking space available for both cars and two-wheelers. The venue is located just off the main road, making it easy for guests to reach by private vehicle or auto.',
  },
  {
    q: 'How can I book the venue?',
    a: 'Call us at 99995 16519 or visit us at G-86, Chander Vihar, Nilothi. Booking in advance is recommended, especially for wedding season (October to February). A partial advance payment confirms your booking.',
  },
]

function AccordionItem({ faq, isOpen, onClick, index }) {
  return (
    <div
      className={`rounded-xl overflow-hidden transition-all duration-400 ${
        isOpen
          ? 'bg-white shadow-[0_8px_40px_rgba(45,24,16,0.1)] ring-1 ring-gold/40'
          : 'bg-white shadow-[0_2px_12px_rgba(45,24,16,0.06)] border border-warm-dark/25 hover:shadow-[0_4px_20px_rgba(45,24,16,0.08)] hover:border-gold/30'
      }`}
    >
      <button
        onClick={onClick}
        className="w-full flex items-center gap-5 px-8 py-6 text-left"
      >
        <span
          className={`shrink-0 w-10 h-10 rounded-lg flex items-center justify-center text-sm font-bold transition-all duration-400 ${
            isOpen
              ? 'bg-gold text-charcoal shadow-[0_2px_12px_rgba(201,149,60,0.25)]'
              : 'bg-warm-dark/40 text-charcoal/40 group-hover:bg-gold/10 group-hover:text-gold'
          }`}
        >
          {String(index + 1).padStart(2, '0')}
        </span>

        <span
          className={`flex-1 text-lg leading-relaxed transition-all duration-300 ${
            isOpen
              ? 'text-charcoal font-serif font-semibold'
              : 'text-charcoal/70 font-medium group-hover:text-charcoal'
          }`}
        >
          {faq.q}
        </span>

        <div
          className={`shrink-0 w-9 h-9 rounded-lg flex items-center justify-center transition-all duration-400 ${
            isOpen
              ? 'bg-gold/10 text-gold rotate-180'
              : 'bg-transparent text-charcoal/25 group-hover:text-gold/60'
          }`}
        >
          <svg
            className="w-5 h-5 transition-transform duration-400"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
            strokeWidth={2}
          >
            <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
          </svg>
        </div>
      </button>

      <div
        className={`overflow-hidden transition-all duration-400 ease-in-out ${
          isOpen ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'
        }`}
      >
        <div className="pl-[84px] pr-8 pb-7">
          <div className="w-12 h-0.5 bg-gradient-to-r from-gold/50 to-transparent rounded-full mb-5" />
          <p className="text-charcoal/55 leading-[1.8] text-base">
            {faq.a}
          </p>
        </div>
      </div>
    </div>
  )
}

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState(null)
  const [ref, inView] = useInView()

  return (
    <section className="relative py-20 md:py-28 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-warm-dark/30 via-warm to-warm-dark/20" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(201,149,60,0.04)_0%,transparent_60%)]" />

      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-gradient-to-b from-gold/[0.03] to-transparent rounded-full blur-3xl pointer-events-none" />

      <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div
          ref={ref}
          className={`text-center mb-16 transition-all duration-700 ${
            inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}
        >
          <span className="text-gold text-xs tracking-[0.25em] uppercase mb-4 block">
            Got Questions?
          </span>
          <h2 className="text-4xl md:text-5xl font-serif text-charcoal mb-4">
            Frequently Asked Questions
          </h2>
          <div className="w-16 h-px bg-gradient-to-r from-transparent via-gold to-transparent mx-auto mb-6" />
          <p className="text-charcoal/50 max-w-2xl mx-auto text-lg leading-relaxed">
            Everything you need to know about hosting your event at Aggarwal Banquet.
          </p>
        </div>

        <div className="space-y-4">
          {faqs.map((faq, i) => (
            <AccordionItem
              key={i}
              faq={faq}
              index={i}
              isOpen={openIndex === i}
              onClick={() => setOpenIndex(openIndex === i ? null : i)}
            />
          ))}
        </div>
      </div>
    </section>
  )
}
