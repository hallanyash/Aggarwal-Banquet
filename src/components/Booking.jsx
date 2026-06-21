import { useState } from 'react'
import useInView from '../hooks/useInView'

const monthNames = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December']
const dayNames = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat']

const demoBooked = new Set([
  '2026-06-25', '2026-07-02', '2026-07-15', '2026-07-20',
  '2026-08-05', '2026-08-18', '2026-09-10', '2026-09-25',
  '2026-10-02', '2026-10-12', '2026-10-20', '2026-11-08',
  '2026-11-22', '2026-12-05', '2026-12-15',
])

function Calendar({ selectedDate, onSelectDate }) {
  const [current, setCurrent] = useState(() => new Date())
  const year = current.getFullYear()
  const month = current.getMonth()

  const daysInMonth = new Date(year, month + 1, 0).getDate()
  const firstDay = new Date(year, month, 1).getDay()
  const today = new Date()
  today.setHours(0, 0, 0, 0)

  const cells = []
  for (let i = 0; i < firstDay; i++) {
    cells.push(<div key={`e-${i}`} />)
  }
  for (let d = 1; d <= daysInMonth; d++) {
    const date = new Date(year, month, d)
    const dateStr = `${year}-${String(month + 1).padStart(2, '0')}-${String(d).padStart(2, '0')}`
    const isPast = date < today
    const isBooked = demoBooked.has(dateStr)
    const isSelected = selectedDate === dateStr

    cells.push(
      <button
        key={d}
        onClick={() => {
          if (!isPast && !isBooked) onSelectDate(isSelected ? null : dateStr)
        }}
        disabled={isPast || isBooked}
        className={`aspect-square text-sm rounded-sm transition-all duration-200 flex items-center justify-center ${
          isSelected
            ? 'bg-gold text-charcoal font-semibold shadow-[0_2px_8px_rgba(201,149,60,0.3)]'
            : isPast || isBooked
              ? 'text-charcoal/15 cursor-not-allowed'
              : 'text-charcoal/60 hover:bg-gold/10 hover:text-gold cursor-pointer'
        }`}
        title={isBooked ? 'Booked' : isPast ? 'Past date' : ''}
      >
        {isBooked && !isPast ? (
          <span className="relative">
            {d}
            <span className="absolute -top-0.5 -right-1.5 w-1 h-1 rounded-full bg-rose-300" />
          </span>
        ) : (
          d
        )}
      </button>
    )
  }

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <button
          onClick={() => setCurrent(new Date(year, month - 1, 1))}
          className="w-8 h-8 flex items-center justify-center border border-warm-dark/30 rounded-sm text-charcoal/40 hover:text-gold hover:border-gold/50 transition-all"
          aria-label="Previous month"
        >
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeWidth={1.5} d="M15 19l-7-7 7-7" />
          </svg>
        </button>
        <span className="font-serif text-base text-charcoal">{monthNames[month]} {year}</span>
        <button
          onClick={() => setCurrent(new Date(year, month + 1, 1))}
          className="w-8 h-8 flex items-center justify-center border border-warm-dark/30 rounded-sm text-charcoal/40 hover:text-gold hover:border-gold/50 transition-all"
          aria-label="Next month"
        >
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeWidth={1.5} d="M9 5l7 7-7 7" />
          </svg>
        </button>
      </div>

      <div className="grid grid-cols-7 gap-px mb-2">
        {dayNames.map((d) => (
          <div key={d} className="text-center text-[10px] font-medium text-charcoal/40 tracking-wider uppercase py-2">
            {d}
          </div>
        ))}
      </div>

      <div className="grid grid-cols-7 gap-px">{cells}</div>

      <div className="flex gap-4 mt-5 text-[10px] text-charcoal/40">
        <span className="flex items-center gap-1.5"><span className="w-2.5 h-2.5 rounded-sm bg-gold" /> Selected</span>
        <span className="flex items-center gap-1.5"><span className="w-2.5 h-2.5 rounded-sm bg-warm-dark/40 relative"><span className="absolute -top-0.5 -right-0.5 w-1 h-1 rounded-full bg-rose-300" /></span> Booked</span>
        <span className="flex items-center gap-1.5"><span className="w-2.5 h-2.5 rounded-sm border border-warm-dark/30 bg-white" /> Available</span>
      </div>
    </div>
  )
}

export default function Booking() {
  const [selectedDate, setSelectedDate] = useState(null)
  const [form, setForm] = useState({ name: '', phone: '', event: '', guests: '' })
  const [submitted, setSubmitted] = useState(false)
  const [ref, inView] = useInView()

  const handleChange = (e) => setForm((prev) => ({ ...prev, [e.target.id]: e.target.value }))

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!selectedDate) return
    console.log('Booking inquiry:', { ...form, date: selectedDate })
    setSubmitted(true)
    setForm({ name: '', phone: '', event: '', guests: '' })
    setSelectedDate(null)
    setTimeout(() => setSubmitted(false), 4000)
  }

  return (
    <section id="booking" className="relative py-20 md:py-28 bg-white overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_left,rgba(201,149,60,0.03)_0%,transparent_60%)]" />

      <div className="relative max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div
          ref={ref}
          className={`text-center mb-14 transition-all duration-700 ${
            inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}
        >
          <span className="text-gold text-xs tracking-[0.25em] uppercase mb-4 block">Availability</span>
          <h2 className="text-4xl md:text-5xl font-serif text-charcoal mb-4">Check &amp; Book</h2>
          <div className="w-16 h-px bg-gradient-to-r from-transparent via-gold to-transparent mx-auto mb-6" />
          <p className="text-charcoal/50 max-w-xl mx-auto text-lg leading-relaxed">
            Pick a date and send us a quick inquiry. We&apos;ll confirm availability and get back to you.
          </p>
        </div>

        <div className="grid lg:grid-cols-5 gap-8 items-start">
          <div className="lg:col-span-3 bg-warm rounded-sm p-6 md:p-8 border border-warm-dark/20 shadow-sm">
            <Calendar selectedDate={selectedDate} onSelectDate={setSelectedDate} />
          </div>

          <div className="lg:col-span-2">
            <div className="bg-warm rounded-sm p-6 md:p-8 border border-warm-dark/20 shadow-sm">
              <h3 className="font-serif text-lg text-charcoal mb-5">Quick Inquiry</h3>
              {submitted ? (
                <div className="text-center py-8">
                  <div className="w-12 h-12 rounded-full bg-green-50 flex items-center justify-center mx-auto mb-3">
                    <svg className="w-6 h-6 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                  <p className="text-green-600 text-sm">Thank you! We&apos;ll check availability and reach out shortly.</p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div>
                    <label className="block text-xs font-medium text-charcoal/60 mb-1.5 uppercase tracking-wider">Selected Date</label>
                    <div className={`w-full px-4 py-2.5 bg-white border rounded-sm text-sm transition-colors ${selectedDate ? 'border-gold text-charcoal' : 'border-warm-dark/30 text-charcoal/30'}`}>
                      {selectedDate || 'Pick a date from the calendar'}
                    </div>
                  </div>

                  <div>
                    <label htmlFor="name" className="block text-xs font-medium text-charcoal/60 mb-1.5 uppercase tracking-wider">Your Name</label>
                    <input type="text" id="name" value={form.name} onChange={handleChange} required className="w-full px-4 py-2.5 bg-white border border-warm-dark/30 rounded-sm text-charcoal placeholder-charcoal/30 focus:outline-none focus:border-gold transition-colors text-sm" placeholder="Enter your name" />
                  </div>

                  <div>
                    <label htmlFor="phone" className="block text-xs font-medium text-charcoal/60 mb-1.5 uppercase tracking-wider">Phone Number</label>
                    <input type="tel" id="phone" value={form.phone} onChange={handleChange} required className="w-full px-4 py-2.5 bg-white border border-warm-dark/30 rounded-sm text-charcoal placeholder-charcoal/30 focus:outline-none focus:border-gold transition-colors text-sm" placeholder="Enter your phone" />
                  </div>

                  <div>
                    <label htmlFor="event" className="block text-xs font-medium text-charcoal/60 mb-1.5 uppercase tracking-wider">Event Type</label>
                    <select id="event" value={form.event} onChange={handleChange} required className="w-full px-4 py-2.5 bg-white border border-warm-dark/30 rounded-sm text-charcoal focus:outline-none focus:border-gold transition-colors text-sm">
                      <option value="">Select event</option>
                      <option value="wedding">Wedding / Reception</option>
                      <option value="engagement">Engagement</option>
                      <option value="birthday">Birthday Party</option>
                      <option value="corporate">Corporate Event</option>
                      <option value="other">Other</option>
                    </select>
                  </div>

                  <button
                    type="submit"
                    disabled={!selectedDate}
                    className="w-full px-6 py-3 bg-gold text-charcoal font-semibold tracking-wider uppercase text-sm hover:bg-gold-light transition-all duration-300 rounded-sm disabled:opacity-40 disabled:cursor-not-allowed"
                  >
                    Send Inquiry
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
