export default function Contact() {
  return (
    <section id="contact" className="py-20 md:py-28 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16 animate-fade-in">
          <h2 className="text-4xl md:text-5xl font-serif text-charcoal mb-4">Get in Touch</h2>
          <div className="w-16 h-0.5 bg-gold mx-auto mb-6" />
          <p className="text-charcoal/60 max-w-2xl mx-auto text-lg leading-relaxed">
            Ready to plan your event? Reach out to us and let&apos;s create something beautiful together.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12">
          <div>
            <form className="space-y-6">
              <div className="grid sm:grid-cols-2 gap-6">
                <div>
                  <label htmlFor="name" className="block text-sm font-medium text-charcoal/80 mb-2 tracking-wider uppercase">
                    Your Name
                  </label>
                  <input
                    type="text"
                    id="name"
                    className="w-full px-4 py-3 bg-warm border border-warm-dark/40 rounded-sm text-charcoal placeholder-charcoal/30 focus:outline-none focus:border-gold transition-colors"
                    placeholder="Enter your name"
                  />
                </div>
                <div>
                  <label htmlFor="email" className="block text-sm font-medium text-charcoal/80 mb-2 tracking-wider uppercase">
                    Email Address
                  </label>
                  <input
                    type="email"
                    id="email"
                    className="w-full px-4 py-3 bg-warm border border-warm-dark/40 rounded-sm text-charcoal placeholder-charcoal/30 focus:outline-none focus:border-gold transition-colors"
                    placeholder="Enter your email"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="phone" className="block text-sm font-medium text-charcoal/80 mb-2 tracking-wider uppercase">
                  Phone Number
                </label>
                <input
                  type="tel"
                  id="phone"
                  className="w-full px-4 py-3 bg-warm border border-warm-dark/40 rounded-sm text-charcoal placeholder-charcoal/30 focus:outline-none focus:border-gold transition-colors"
                  placeholder="Enter your phone number"
                />
              </div>

              <div>
                <label htmlFor="event" className="block text-sm font-medium text-charcoal/80 mb-2 tracking-wider uppercase">
                  Event Type
                </label>
                <select
                  id="event"
                  className="w-full px-4 py-3 bg-warm border border-warm-dark/40 rounded-sm text-charcoal focus:outline-none focus:border-gold transition-colors"
                  defaultValue=""
                >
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
                <textarea
                  id="message"
                  rows={5}
                  className="w-full px-4 py-3 bg-warm border border-warm-dark/40 rounded-sm text-charcoal placeholder-charcoal/30 focus:outline-none focus:border-gold transition-colors resize-none"
                  placeholder="Tell us about your event..."
                />
              </div>

              <button
                type="button"
                className="w-full sm:w-auto px-10 py-4 bg-gold text-charcoal font-semibold tracking-wider uppercase text-sm hover:bg-gold-light transition-all duration-300 rounded-sm"
              >
                Send Message
              </button>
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
