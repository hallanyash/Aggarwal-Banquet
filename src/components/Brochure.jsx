import { useState } from 'react'
import useInView from '../hooks/useInView'

function PrintBrochure({ data, onClose }) {
  const handlePrint = () => window.print()

  return (
    <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4 animate-scale-in" onClick={onClose}>
      <div
        className="bg-white w-full max-w-3xl max-h-[90vh] overflow-y-auto rounded-sm shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="sticky top-0 bg-white border-b border-gray-100 px-6 py-4 flex items-center justify-between z-10 no-print">
          <h3 className="font-serif text-lg text-charcoal">Brochure Preview</h3>
          <div className="flex gap-3">
            <button
              onClick={handlePrint}
              className="px-5 py-2 bg-gold text-charcoal font-semibold text-xs uppercase tracking-wider rounded-sm hover:bg-gold-light transition-colors flex items-center gap-2"
            >
              <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 17h2a2 2 0 002-2v-4a2 2 0 00-2-2H5a2 2 0 00-2 2v4a2 2 0 002 2h2m2 4h6a2 2 0 002-2v-4a2 2 0 00-2-2H9a2 2 0 00-2 2v4a2 2 0 002 2zm8-12V5a2 2 0 00-2-2H9a2 2 0 00-2 2v4h10z" />
              </svg>
              Print
            </button>
            <button onClick={onClose} className="text-charcoal/30 hover:text-charcoal transition-colors">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeWidth={1.5} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>
        </div>

        <div className="p-8 md:p-12" id="brochure-content">
          <div className="text-center border-b-2 border-gold/20 pb-8 mb-8">
            <h1 className="text-4xl font-serif text-charcoal mb-2">Aggarwal Banquet</h1>
            <p className="text-gold font-medium tracking-wider uppercase text-xs">Your Trusted Venue in Nilothi</p>
          </div>

          <div className="grid md:grid-cols-2 gap-8 mb-8">
            <div>
              <h4 className="font-serif text-base text-charcoal mb-4 border-b border-warm-dark/20 pb-2">Venue Details</h4>
              <table className="w-full text-sm">
                <tbody>
                  {[
                    ['Capacity', 'Up to 200 guests'],
                    ['Hall Type', 'Air-conditioned with stage'],
                    ['Parking', 'Cars & two-wheelers'],
                    ['Catering', 'In-house (veg & non-veg)'],
                    ['Cuisines', 'North Indian, Punjabi, Mughlai'],
                    ['Decoration', 'In-house team available'],
                    ['Sound System', 'Included with mics'],
                    ['Generator', 'Backup available'],
                  ].map(([k, v]) => (
                    <tr key={k} className="border-b border-warm-dark/10">
                      <td className="py-2 pr-4 font-medium text-charcoal/60 w-1/3 text-xs">{k}</td>
                      <td className="py-2 text-charcoal/70 text-xs">{v}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div>
              <h4 className="font-serif text-base text-charcoal mb-4 border-b border-warm-dark/20 pb-2">Contact Information</h4>
              <div className="space-y-3 text-sm">
                <div>
                  <p className="text-xs font-medium text-charcoal/60">Address</p>
                  <p className="text-charcoal/70 text-sm leading-relaxed">G-86, opposite daler mehndi farmhouse, Chander Vihar, Nilothi, New Delhi - 110041</p>
                </div>
                <div>
                  <p className="text-xs font-medium text-charcoal/60">Phone</p>
                  <p className="text-charcoal/70">99995 16519</p>
                </div>
                <div>
                  <p className="text-xs font-medium text-charcoal/60">Email</p>
                  <p className="text-charcoal/70">info@aggarwalbanquet.com</p>
                </div>
                <div>
                  <p className="text-xs font-medium text-charcoal/60">Inquiry by</p>
                  <p className="text-charcoal/70">{data.name} &mdash; {data.phone}</p>
                </div>
              </div>

              <h4 className="font-serif text-base text-charcoal mb-3 mt-6 border-b border-warm-dark/20 pb-2">Events We Host</h4>
              <div className="flex flex-wrap gap-2">
                {['Weddings', 'Receptions', 'Engagements', 'Birthdays', 'Anniversaries', 'Corporate'].map((e) => (
                  <span key={e} className="px-3 py-1 bg-warm text-charcoal/60 text-xs rounded-sm border border-warm-dark/20">{e}</span>
                ))}
              </div>
            </div>
          </div>

          <div className="bg-gradient-to-r from-warm to-warm-dark/30 rounded-sm p-6 text-center mt-6 border border-warm-dark/20">
            <p className="text-charcoal/50 text-sm leading-relaxed">
              This brochure was generated for <strong className="text-charcoal/70">{data.name}</strong>. For booking inquiries and
              site visits, please call <strong className="text-charcoal/70">99995 16519</strong> or visit us at the venue.
            </p>
          </div>

          <div className="text-center mt-6 text-charcoal/20 text-[10px] tracking-wide">
            Aggarwal Banquet &mdash; G-86, Chander Vihar, Nilothi, New Delhi &mdash; 99995 16519
          </div>
        </div>
      </div>
    </div>
  )
}

export default function Brochure() {
  const [form, setForm] = useState({ name: '', phone: '' })
  const [errors, setErrors] = useState({})
  const [showBrochure, setShowBrochure] = useState(false)
  const [ref, inView] = useInView()

  const handleChange = (e) => {
    const { id, value } = e.target
    setForm((prev) => ({ ...prev, [id]: value }))
    if (errors[id]) setErrors((prev) => ({ ...prev, [id]: '' }))
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    const errs = {}
    if (!form.name.trim()) errs.name = 'Name is required'
    if (!form.phone.trim()) errs.phone = 'Phone is required'
    else if (!/^[+]?[\d\s-]{10,15}$/.test(form.phone)) errs.phone = 'Invalid phone number'
    setErrors(errs)
    if (Object.keys(errs).length > 0) return
    setShowBrochure(true)
  }

  return (
    <section id="brochure" className="relative py-20 md:py-28 bg-gradient-to-b from-white to-warm overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(201,149,60,0.03)_0%,transparent_60%)]" />

      <div className="relative max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <div
          ref={ref}
          className={`text-center mb-12 transition-all duration-700 ${
            inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}
        >
          <span className="text-gold text-xs tracking-[0.25em] uppercase mb-4 block">Download</span>
          <h2 className="text-4xl md:text-5xl font-serif text-charcoal mb-4">Venue Brochure</h2>
          <div className="w-16 h-px bg-gradient-to-r from-transparent via-gold to-transparent mx-auto mb-6" />
          <p className="text-charcoal/50 max-w-xl mx-auto text-lg leading-relaxed">
            Enter your details below to view and print a detailed brochure of Aggarwal Banquet.
          </p>
        </div>

        <div className="bg-white rounded-sm shadow-[0_4px_24px_rgba(45,24,16,0.06)] border border-warm-dark/20 p-8 md:p-10 max-w-md mx-auto">
          <form onSubmit={handleSubmit} noValidate className="space-y-5">
            <div>
              <label htmlFor="name" className="block text-xs font-medium text-charcoal/60 mb-1.5 uppercase tracking-wider">
                Your Name <span className="text-rose-400">*</span>
              </label>
              <input
                type="text"
                id="name"
                value={form.name}
                onChange={handleChange}
                className={`w-full px-4 py-3 bg-warm border rounded-sm text-charcoal placeholder-charcoal/30 focus:outline-none transition-colors text-sm ${
                  errors.name ? 'border-rose-300' : 'border-warm-dark/30 focus:border-gold'
                }`}
                placeholder="Enter your full name"
              />
              {errors.name && <p className="mt-1 text-rose-400 text-xs">{errors.name}</p>}
            </div>

            <div>
              <label htmlFor="phone" className="block text-xs font-medium text-charcoal/60 mb-1.5 uppercase tracking-wider">
                Phone Number <span className="text-rose-400">*</span>
              </label>
              <input
                type="tel"
                id="phone"
                value={form.phone}
                onChange={handleChange}
                className={`w-full px-4 py-3 bg-warm border rounded-sm text-charcoal placeholder-charcoal/30 focus:outline-none transition-colors text-sm ${
                  errors.phone ? 'border-rose-300' : 'border-warm-dark/30 focus:border-gold'
                }`}
                placeholder="Enter your phone number"
              />
              {errors.phone && <p className="mt-1 text-rose-400 text-xs">{errors.phone}</p>}
            </div>

            <button
              type="submit"
              className="w-full px-8 py-3.5 bg-gold text-charcoal font-semibold tracking-wider uppercase text-sm hover:bg-gold-light transition-all duration-300 rounded-sm"
            >
              View Brochure
            </button>
          </form>
        </div>
      </div>

      {showBrochure && (
        <PrintBrochure
          data={form}
          onClose={() => {
            setShowBrochure(false)
            setForm({ name: '', phone: '' })
          }}
        />
      )}
    </section>
  )
}
