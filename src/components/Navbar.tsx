import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Menu, X, Phone } from 'lucide-react'

const links = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Services', href: '#services' },
  { label: 'Gallery', href: '#gallery' },
  { label: 'Reviews', href: '#reviews' },
  { label: 'FAQ', href: '#faq' },
  { label: 'Contact', href: '#contact' },
]

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled ? 'bg-white/90 backdrop-blur-md shadow-md shadow-slate-200/60' : 'bg-transparent'
      }`}
    >
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4 lg:px-10">
        <a href="#home" className="flex items-center gap-2 font-heading text-xl font-bold">
          <span className="flex h-9 w-9 items-center justify-center rounded-full bg-arc-gradient text-white">
            <svg viewBox="0 0 24 24" width="18" height="18" fill="none">
              <path d="M4 10c3 6 13 6 16 0" stroke="white" strokeWidth="2" strokeLinecap="round" />
            </svg>
          </span>
          <span className={scrolled ? 'text-medical-blue' : 'text-medical-blue'}>
            Smile Arc <span className="text-teal">Dental</span>
          </span>
        </a>

        <ul className="hidden items-center gap-8 lg:flex">
          {links.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                className="text-sm font-medium text-ink/80 transition-colors hover:text-teal"
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="hidden items-center gap-4 lg:flex">
          <a
            href="tel:+9779765000886"
            className="flex items-center gap-2 text-sm font-semibold text-medical-blue hover:text-teal"
          >
            <Phone size={16} /> +977 9765000886
          </a>
          <a
            href="#appointment"
            className="btn-ripple rounded-full bg-arc-gradient px-6 py-2.5 text-sm font-semibold text-white shadow-md shadow-medical-blue/25 transition-transform hover:-translate-y-0.5 hover:shadow-lg hover:shadow-teal/30"
          >
            Book Appointment
          </a>
        </div>

        <button
          className="text-medical-blue lg:hidden"
          onClick={() => setOpen(true)}
          aria-label="Open menu"
        >
          <Menu size={28} />
        </button>
      </nav>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-medical-blue/95 backdrop-blur-sm lg:hidden"
          >
            <div className="flex justify-end p-6">
              <button
                onClick={() => setOpen(false)}
                aria-label="Close menu"
                className="text-white"
              >
                <X size={28} />
              </button>
            </div>
            <motion.ul
              initial="hidden"
              animate="show"
              variants={{ show: { transition: { staggerChildren: 0.06 } } }}
              className="flex flex-col items-center gap-6 px-6 pt-4"
            >
              {links.map((link) => (
                <motion.li
                  key={link.href}
                  variants={{ hidden: { opacity: 0, y: 12 }, show: { opacity: 1, y: 0 } }}
                >
                  <a
                    href={link.href}
                    onClick={() => setOpen(false)}
                    className="text-2xl font-heading font-medium text-white"
                  >
                    {link.label}
                  </a>
                </motion.li>
              ))}
              <motion.li variants={{ hidden: { opacity: 0, y: 12 }, show: { opacity: 1, y: 0 } }}>
                <a
                  href="#appointment"
                  onClick={() => setOpen(false)}
                  className="mt-4 inline-block rounded-full bg-white px-8 py-3 text-sm font-semibold text-medical-blue"
                >
                  Book Appointment
                </a>
              </motion.li>
            </motion.ul>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}
