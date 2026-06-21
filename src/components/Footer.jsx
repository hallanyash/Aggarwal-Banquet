export default function Footer() {
  return (
    <footer className="relative bg-charcoal overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(201,149,60,0.04)_0%,transparent_60%)]" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid md:grid-cols-3 gap-10">
          <div>
            <h3 className="font-serif text-xl text-gold-light mb-4">
              Aggarwal <span className="text-warm-dark/50">Banquet</span>
            </h3>
            <p className="text-warm-dark/30 text-sm leading-relaxed">
              A trusted venue in Nilothi for weddings, family celebrations, and corporate events.
              We focus on good food, clean facilities, and reliable service.
            </p>
          </div>

          <div>
            <h4 className="text-xs font-semibold text-warm-dark/50 uppercase tracking-wider mb-4">Quick Links</h4>
            <ul className="space-y-2">
              {[
                { label: 'Home', href: '#hero' },
                { label: 'Details', href: '#details' },
                { label: 'Ambiance', href: '#ambiance' },
                { label: 'Gallery', href: '#gallery' },
                { label: 'Reviews', href: '#testimonials' },
                { label: 'Book', href: '#booking' },
                { label: 'Brochure', href: '#brochure' },
                { label: 'Contact', href: '#contact' },
              ].map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-warm-dark/30 hover:text-gold-light transition-colors text-sm"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-xs font-semibold text-warm-dark/50 uppercase tracking-wider mb-4">Contact</h4>
            <ul className="space-y-3 text-warm-dark/30 text-sm">
              <li>G-86, opposite daler mehndi farmhouse,</li>
              <li>Chander Vihar, Nilothi,</li>
              <li>New Delhi, Delhi - 110041</li>
              <li>
                <a href="tel:9999516519" className="hover:text-gold-light transition-colors">
                  99995 16519
                </a>
              </li>
              <li>
                <a href="mailto:info@aggarwalbanquet.com" className="hover:text-gold-light transition-colors">
                  info@aggarwalbanquet.com
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gold/5 mt-10 pt-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-warm-dark/20 text-xs">
            &copy; {new Date().getFullYear()} Aggarwal Banquet. All rights reserved.
          </p>
          <div className="flex gap-4 text-warm-dark/20 text-xs">
            <span>Built with care in Nilothi</span>
          </div>
        </div>
      </div>
    </footer>
  )
}
