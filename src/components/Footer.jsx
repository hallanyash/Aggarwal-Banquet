export default function Footer() {
  return (
    <footer className="bg-charcoal border-t border-gold/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid md:grid-cols-3 gap-10">
          <div>
            <h3 className="font-serif text-2xl text-gold-light mb-4">Aggarwal Banquet</h3>
            <p className="text-warm-dark/50 leading-relaxed text-sm">
              Where every celebration becomes a timeless memory. We are dedicated to making your
              special moments truly unforgettable with our premium services and warm hospitality.
            </p>
          </div>

          <div>
            <h4 className="text-sm font-semibold text-warm-dark/80 uppercase tracking-wider mb-4">Quick Links</h4>
            <ul className="space-y-2">
              {[
                { label: 'Home', href: '#hero' },
                { label: 'Details', href: '#details' },
                { label: 'Ambiance', href: '#ambiance' },
                { label: 'Gallery', href: '#gallery' },
                { label: 'Contact', href: '#contact' },
              ].map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-warm-dark/50 hover:text-gold-light transition-colors text-sm"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-sm font-semibold text-warm-dark/80 uppercase tracking-wider mb-4">Contact</h4>
            <ul className="space-y-3 text-warm-dark/50 text-sm">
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

        <div className="border-t border-gold/10 mt-10 pt-8 text-center">
          <p className="text-warm-dark/40 text-sm">
            &copy; {new Date().getFullYear()} Aggarwal Banquet. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  )
}
