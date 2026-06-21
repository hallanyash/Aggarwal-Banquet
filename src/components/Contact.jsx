import { useState } from 'react'
import useInView from '../hooks/useInView'

const FORM_ENDPOINT = ''

const initialForm = { name: '', email: '', phone: '', event: '', message: '' }

function validate(form) {
  const errors = {}
  if (!form.name.trim()) errors.name = 'Name is required'
  if (!form.email.trim()) errors.email = 'Email is required'
  else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) errors.email = 'Invalid email address'
  if (!form.phone.trim()) errors.phone = 'Phone is required'
  else if (!/^[+]?[\d\s-]{10,15}$/.test(form.phone)) errors.phone = 'Invalid phone number'
  if (!form.message.trim()) errors.message = 'Message is required'
  return errors
}

export default function Contact() {
  const [form, setForm] = useState(initialForm)
  const [errors, setErrors] = useState({})
  const [status, setStatus] = useState('idle') // idle | loading | success | error
  const [ref, inView] = useInView()

  const handleChange = (e) => {
    const { id, value } = e.target
    setForm((prev) => ({ ...prev, [id]: value }))
    if (errors[id]) setErrors((prev) => ({ ...prev, [id]: '' }))
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    const validationErrors = validate(form)
    setErrors(validationErrors)
    if (Object.keys(validationErrors).length > 0) return

    setStatus('loading')

    if (!FORM_ENDPOINT) {
      await new Promise((r) => setTimeout(r, 1000))
      console.log('Form data:', form)
      setStatus('success')
      setForm(initialForm)
      setTimeout(() => setStatus('idle'), 4000)
      return
    }

    try {
      const res = await fetch(FORM_ENDPOINT, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      })
      if (!res.ok) throw new Error('Submission failed')
      setStatus('success')
      setForm(initialForm)
      setTimeout(() => setStatus('idle'), 4000)
    } catch {
      setStatus('error')
      setTimeout(() => setStatus('idle'), 4000)
    }
  }

  const inputClass = (field) =>
    `w-full px-4 py-3 bg-warm border rounded-sm text-charcoal placeholder-charcoal/30 focus:outline-none transition-colors ${
      errors[field] ? 'border-red-400 focus:border-red-500' : 'border-warm-dark/40 focus:border-gold'
    }`

  return (
    <section id="contact" className="py-20 md:py-28 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div
          ref={ref}
          className={`text-center mb-16 transition-all duration-700 ${
            inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}
        >
          <h2 className="text-4xl md:text-5xl font-serif text-charcoal mb-4">Get in Touch</h2>
          <div className="w-16 h-0.5 bg-gold mx-auto mb-6" />
          <p className="text-charcoal/60 max-w-2xl mx-auto text-lg leading-relaxed">
            Ready to plan your event? Reach out to us and let&apos;s create something beautiful together.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12">
          <div>
            <form onSubmit={handleSubmit} className="space-y-6" noValidate>
              <div className="grid sm:grid-cols-2 gap-6">
                <div>
                  <label htmlFor="name" className="block text-sm font-medium text-charcoal/80 mb-2 tracking-wider uppercase">
                    Your Name
                  </label>
                  <input type="text" id="name" value={form.name} onChange={handleChange} className={inputClass('name')} placeholder="Enter your name" />
                  {errors.name && <p className="mt-1 text-red-400 text-xs">{errors.name}</p>}
                </div>
                <div>
                  <label htmlFor="email" className="block text-sm font-medium text-charcoal/80 mb-2 tracking-wider uppercase">
                    Email Address
                  </label>
                  <input type="email" id="email" value={form.email} onChange={handleChange} className={inputClass('email')} placeholder="Enter your email" />
                  {errors.email && <p className="mt-1 text-red-400 text-xs">{errors.email}</p>}
                </div>
              </div>

              <div>
                <label htmlFor="phone" className="block text-sm font-medium text-charcoal/80 mb-2 tracking-wider uppercase">
                  Phone Number
                </label>
                <input type="tel" id="phone" value={form.phone} onChange={handleChange} className={inputClass('phone')} placeholder="Enter your phone number" />
                {errors.phone && <p className="mt-1 text-red-400 text-xs">{errors.phone}</p>}
              </div>

              <div>
                <label htmlFor="event" className="block text-sm font-medium text-charcoal/80 mb-2 tracking-wider uppercase">
                  Event Type
                </label>
                <select id="event" value={form.event} onChange={handleChange} className={inputClass('event')} defaultValue="">
                  <option value="" disabled>Select event type</option>
                  <option value="wedding">Wedding / Reception</option>
                  <option value="engagement">Engagement</option>
                  <option value="birthday">Birthday Party</option>
                  <option value="corporate">Corporate Event</option>
                  <option value="social">Social Gathering</option>
                  <option value="other">Other</option>
                </select>
              </div>

              <div>
                <label htmlFor="message" className="block text-sm font-medium text-charcoal/80 mb-2 tracking-wider uppercase">
                  Message
                </label>
                <textarea id="message" rows={5} value={form.message} onChange={handleChange} className={inputClass('message')} placeholder="Tell us about your event..." />
                {errors.message && <p className="mt-1 text-red-400 text-xs">{errors.message}</p>}
              </div>

              <button
                type="submit"
                disabled={status === 'loading'}
                className="w-full sm:w-auto px-10 py-4 bg-gold text-charcoal font-semibold tracking-wider uppercase text-sm hover:bg-gold-light transition-all duration-300 rounded-sm disabled:opacity-60 disabled:cursor-not-allowed flex items-center justify-center gap-3"
              >
                {status === 'loading' ? (
                  <>
                    <span className="w-4 h-4 border-2 border-charcoal/30 border-t-charcoal rounded-full animate-spin" />
                    Sending...
                  </>
                ) : (
                  'Send Message'
                )}
              </button>

              {status === 'success' && (
                <p className="text-green-600 text-sm mt-2">Message sent successfully! We&apos;ll get back to you soon.</p>
              )}
              {status === 'error' && (
                <p className="text-red-400 text-sm mt-2">Something went wrong. Please try again or call us directly.</p>
              )}
            </form>
          </div>

          <div className="space-y-8">
            <div className="bg-warm rounded-sm p-8 border border-warm-dark/30">
              <h3 className="text-xl font-serif text-charcoal mb-6">Contact Information</h3>
              <div className="space-y-5">
                <div className="flex items-start gap-4">
                  <div className="text-gold mt-1 shrink-0">
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                    </svg>
                  </div>
                  <div>
                    <p className="text-sm font-medium text-charcoal/80 mb-1">Address</p>
                    <p className="text-charcoal/60 leading-relaxed">
                      G-86, opposite daler mehndi farmhouse,<br />
                      Chander Vihar, Nilothi,<br />
                      New Delhi, Delhi - 110041
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="text-gold mt-1 shrink-0">
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                    </svg>
                  </div>
                  <div>
                    <p className="text-sm font-medium text-charcoal/80 mb-1">Phone</p>
                    <a href="tel:9999516519" className="text-charcoal/60 hover:text-gold transition-colors">
                      99995 16519
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="text-gold mt-1 shrink-0">
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                    </svg>
                  </div>
                  <div>
                    <p className="text-sm font-medium text-charcoal/80 mb-1">Email</p>
                    <a href="mailto:info@aggarwalbanquet.com" className="text-charcoal/60 hover:text-gold transition-colors">
                      info@aggarwalbanquet.com
                    </a>
                  </div>
                </div>
              </div>
            </div>

            <div className="rounded-sm overflow-hidden border border-warm-dark/30 h-72 md:h-80">
              <iframe
                title="Location Map"
                src="https://maps.google.com/maps?q=G-86+opposite+daler+mehndi+farmhouse+Chander+Vihar+Nilothi+New+Delhi+Delhi+110041&output=embed"
                className="w-full h-full"
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
