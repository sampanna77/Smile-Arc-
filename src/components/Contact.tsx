import { motion } from 'framer-motion'
import { Phone, MapPin, Clock, Facebook, Instagram, Music2 } from 'lucide-react'

const hours = [
  { day: 'Sunday – Friday', time: '9:00 AM – 6:00 PM' },
  { day: 'Saturday', time: '10:00 AM – 4:00 PM' },
]

const socials = [
  { icon: Facebook, label: 'Facebook', href: 'https://www.facebook.com/SmileArcDentals/reels/' },
  {
    icon: Instagram,
    label: 'Instagram',
    href: 'https://www.instagram.com/smilebydrkareen_dentalclinic/',
  },
  { icon: Music2, label: 'TikTok', href: 'https://www.tiktok.com/@smilearcdentalclinic' },
]

export default function Contact() {
  return (
    <section id="contact" className="bg-white py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <div className="mx-auto max-w-2xl text-center">
          <span className="section-eyebrow text-xs font-semibold uppercase text-teal">
            Get In Touch
          </span>
          <h2 className="arc-underline mt-4 font-heading text-3xl font-bold text-medical-blue sm:text-4xl">
            Visit or Contact Us
          </h2>
        </div>

        <div className="mt-16 grid gap-10 lg:grid-cols-5">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.6 }}
            className="space-y-6 lg:col-span-2"
          >
            <div className="flex items-start gap-4 rounded-2xl bg-section p-6">
              <Phone className="mt-1 text-teal" size={22} />
              <div>
                <p className="font-heading text-sm font-semibold text-medical-blue">Phone</p>
                <a href="tel:+9779765000886" className="text-sm text-ink/70 hover:text-teal">
                  +977 9765000886
                </a>
              </div>
            </div>

            <div className="flex items-start gap-4 rounded-2xl bg-section p-6">
              <MapPin className="mt-1 text-teal" size={22} />
              <div>
                <p className="font-heading text-sm font-semibold text-medical-blue">Address</p>
                <p className="text-sm text-ink/70">M858+QR, Lalitpur, Nepal</p>
              </div>
            </div>

            <div className="flex items-start gap-4 rounded-2xl bg-section p-6">
              <Clock className="mt-1 text-teal" size={22} />
              <div>
                <p className="font-heading text-sm font-semibold text-medical-blue">
                  Business Hours
                </p>
                {hours.map((h) => (
                  <p key={h.day} className="text-sm text-ink/70">
                    {h.day}: {h.time}
                  </p>
                ))}
              </div>
            </div>

            <div className="flex gap-3">
              {socials.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={social.label}
                  className="flex h-11 w-11 items-center justify-center rounded-full bg-arc-gradient text-white transition-transform hover:-translate-y-1"
                >
                  <social.icon size={18} />
                </a>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="overflow-hidden rounded-3xl shadow-lg lg:col-span-3"
          >
            <iframe
              title="Smile Arc Dental Clinic location"
              src="https://www.google.com/maps?q=M858%2BQR+Lalitpur+Nepal&output=embed"
              className="h-[420px] w-full border-0"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </motion.div>
        </div>
      </div>
    </section>
  )
}
