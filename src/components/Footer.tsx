import { Facebook, Instagram, Music2, Phone, MapPin } from 'lucide-react'

const links = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Services', href: '#services' },
  { label: 'Gallery', href: '#gallery' },
  { label: 'FAQ', href: '#faq' },
  { label: 'Contact', href: '#contact' },
]

export default function Footer() {
  return (
    <footer className="bg-medical-blue py-16 text-white">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <div className="flex items-center gap-2 font-heading text-xl font-bold">
              <span className="flex h-9 w-9 items-center justify-center rounded-full bg-white/10">
                <svg viewBox="0 0 24 24" width="18" height="18" fill="none">
                  <path
                    d="M4 10c3 6 13 6 16 0"
                    stroke="white"
                    strokeWidth="2"
                    strokeLinecap="round"
                  />
                </svg>
              </span>
              Smile Arc Dental
            </div>
            <p className="mt-4 text-sm text-white/70">
              Premium, modern dental care in the heart of Lalitpur — crafted around your comfort
              and confidence.
            </p>
          </div>

          <div>
            <p className="font-heading text-sm font-semibold uppercase tracking-wide text-white/80">
              Quick Links
            </p>
            <ul className="mt-4 space-y-2">
              {links.map((link) => (
                <li key={link.href}>
                  <a href={link.href} className="text-sm text-white/70 hover:text-teal">
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="font-heading text-sm font-semibold uppercase tracking-wide text-white/80">
              Contact
            </p>
            <div className="mt-4 space-y-3 text-sm text-white/70">
              <a href="tel:+9779765000886" className="flex items-center gap-2 hover:text-teal">
                <Phone size={16} /> +977 9765000886
              </a>
              <p className="flex items-start gap-2">
                <MapPin size={16} className="mt-0.5 shrink-0" /> M858+QR, Lalitpur, Nepal
              </p>
            </div>
          </div>

          <div>
            <p className="font-heading text-sm font-semibold uppercase tracking-wide text-white/80">
              Follow Us
            </p>
            <div className="mt-4 flex gap-3">
              <a
                href="https://www.facebook.com/SmileArcDentals/reels/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Facebook"
                className="flex h-10 w-10 items-center justify-center rounded-full bg-white/10 hover:bg-teal"
              >
                <Facebook size={16} />
              </a>
              <a
                href="https://www.instagram.com/smilebydrkareen_dentalclinic/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                className="flex h-10 w-10 items-center justify-center rounded-full bg-white/10 hover:bg-teal"
              >
                <Instagram size={16} />
              </a>
              <a
                href="https://www.tiktok.com/@smilearcdentalclinic"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="TikTok"
                className="flex h-10 w-10 items-center justify-center rounded-full bg-white/10 hover:bg-teal"
              >
                <Music2 size={16} />
              </a>
            </div>
          </div>
        </div>

        <div className="mt-12 border-t border-white/10 pt-8 text-center text-xs text-white/50">
          © {new Date().getFullYear()} Smile Arc Dental Clinic. All rights reserved.
        </div>
      </div>
    </footer>
  )
}
