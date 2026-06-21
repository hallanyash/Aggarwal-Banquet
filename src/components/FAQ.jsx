import { useState } from 'react'
import useInView from '../hooks/useInView'

const faqs = [
  {
    q: 'What types of events do you host?',
    a: 'We host a wide range of events including weddings, receptions, engagement ceremonies, birthday parties, corporate events, social gatherings, and festival celebrations. Our versatile space can be tailored to suit any occasion.',
  },
  {
    q: 'What is the maximum guest capacity?',
    a: 'Our banquet hall can comfortably accommodate up to 500+ guests with elegant seating arrangements. For larger gatherings, we can customize the layout to maximize space and ensure a wonderful experience for all your guests.',
  },
  {
    q: 'Do you provide in-house catering?',
    a: 'Yes, we offer in-house catering with a diverse multi-cuisine menu. Our expert chefs specialize in traditional Indian delicacies as well as continental favorites. We also accommodate special dietary requirements upon request.',
  },
  {
    q: 'What facilities are available at the venue?',
    a: 'We provide state-of-the-art sound systems, fully air-conditioned halls, ample parking space, dedicated bridal rooms, and elegant stage setups. Our team also offers decoration services with floral arrangements and themed lighting.',
  },
  {
    q: 'Is parking available for guests?',
    a: 'Yes, we have ample parking space available for your guests. Our dedicated parking area can accommodate a large number of vehicles, ensuring a hassle-free experience for everyone attending your event.',
  },
  {
    q: 'How can I book the venue?',
    a: 'You can reach us at 99995 16519 or visit our venue at G-86, Chander Vihar, Nilothi. We recommend booking in advance, especially during wedding season, to secure your preferred date. A partial payment is required to confirm the booking.',
  },
]

function AccordionItem({ faq, isOpen, onClick }) {
  return (
    <div className="border border-warm-dark/40 rounded-sm overflow-hidden">
      <button
        onClick={onClick}
        className="w-full flex items-center justify-between px-6 py-5 bg-white hover:bg-warm/50 transition-colors text-left"
      >
        <span className="text-charcoal font-medium pr-4">{faq.q}</span>
        <svg
          className={`w-5 h-5 text-gold shrink-0 transition-transform duration-300 ${
            isOpen ? 'rotate-45' : ''
          }`}
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path strokeLinecap="round" strokeWidth={2} d="M12 4v16m8-8H4" />
        </svg>
      </button>
      <div
        className={`overflow-hidden transition-all duration-300 ${
          isOpen ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'
        }`}
      >
        <p className="px-6 pb-5 text-charcoal/60 leading-relaxed">{faq.a}</p>
      </div>
    </div>
  )
}

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState(null)
  const [ref, inView] = useInView()

  return (
    <section className="py-20 md:py-28 bg-white">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <div
          ref={ref}
          className={`text-center mb-14 transition-all duration-700 ${
            inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}
        >
          <h2 className="text-4xl md:text-5xl font-serif text-charcoal mb-4">
            Frequently Asked Questions
          </h2>
          <div className="w-16 h-0.5 bg-gold mx-auto mb-6" />
          <p className="text-charcoal/60 max-w-xl mx-auto text-lg leading-relaxed">
            Everything you need to know about hosting your event at Aggarwal Banquet.
          </p>
        </div>

        <div className="space-y-3">
          {faqs.map((faq, i) => (
            <AccordionItem
              key={i}
              faq={faq}
              isOpen={openIndex === i}
              onClick={() => setOpenIndex(openIndex === i ? null : i)}
            />
          ))}
        </div>
      </div>
    </section>
  )
}
