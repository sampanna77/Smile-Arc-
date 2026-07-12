import { motion } from 'framer-motion'
import { Phone, Calendar, Star, Wrench, UserCheck, HeartHandshake } from 'lucide-react'

const badges = [
  { icon: Star, label: '5-Star Reviews' },
  { icon: Wrench, label: 'Modern Equipment' },
  { icon: UserCheck, label: 'Experienced Dentists' },
  { icon: HeartHandshake, label: 'Comfortable Care' },
]

export default function Hero() {
  return (
    <section
      id="home"
      className="relative flex min-h-screen items-center overflow-hidden bg-arc-gradient-soft pt-28"
    >
      {/* animated background shapes */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <motion.div
          className="absolute -left-24 -top-24 h-72 w-72 rounded-full bg-teal/20 blur-3xl"
          animate={{ y: [0, 30, 0] }}
          transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
        />
        <motion.div
          className="absolute right-0 top-1/3 h-96 w-96 rounded-full bg-medical-blue/10 blur-3xl"
          animate={{ y: [0, -40, 0] }}
          transition={{ duration: 10, repeat: Infinity, ease: 'easeInOut' }}
        />
        <svg
          className="absolute bottom-0 left-1/2 w-[140%] -translate-x-1/2 opacity-30"
          viewBox="0 0 1000 200"
          fill="none"
        >
          <motion.path
            d="M0 100 Q250 200 500 100 T1000 100"
            stroke="#2CB1A6"
            strokeWidth="2"
            strokeDasharray="1000"
            initial={{ strokeDashoffset: 1000 }}
            animate={{ strokeDashoffset: 0 }}
            transition={{ duration: 2.4, ease: 'easeOut' }}
          />
        </svg>
      </div>

      <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-6 lg:grid-cols-2 lg:px-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
        >
          <span className="section-eyebrow inline-block rounded-full bg-white px-4 py-1.5 text-xs font-semibold uppercase text-teal shadow-sm">
            Premium Dental Care · Lalitpur
          </span>
          <h1 className="mt-6 font-heading text-4xl font-bold leading-tight text-medical-blue sm:text-5xl lg:text-6xl">
            Your Smile,
            <br />
            <span className="text-gradient">Perfectly Crafted</span>
          </h1>
          <p className="mt-6 max-w-lg text-lg text-ink/70">
            Smile Arc Dental Clinic blends advanced technology with genuine, gentle care —
            delivering healthy, confident smiles for every member of your family.
          </p>

          <div className="mt-8 flex flex-wrap gap-4">
            <a
              href="#appointment"
              className="btn-ripple flex items-center gap-2 rounded-full bg-arc-gradient px-8 py-3.5 font-semibold text-white shadow-lg shadow-medical-blue/25 transition-transform hover:-translate-y-1"
            >
              <Calendar size={18} /> Book Appointment
            </a>
            <a
              href="tel:+9779765000886"
              className="flex items-center gap-2 rounded-full border-2 border-medical-blue px-8 py-3.5 font-semibold text-medical-blue transition-colors hover:bg-medical-blue hover:text-white"
            >
              <Phone size={18} /> Call Now
            </a>
          </div>

          <div className="mt-10 grid grid-cols-2 gap-4 sm:grid-cols-4">
            {badges.map((badge, i) => (
              <motion.div
                key={badge.label}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4 + i * 0.1 }}
                className="flex flex-col items-center gap-2 rounded-2xl bg-white/70 p-4 text-center shadow-sm backdrop-blur"
              >
                <badge.icon className="text-teal" size={22} />
                <span className="text-xs font-medium text-ink/70">{badge.label}</span>
              </motion.div>
            ))}
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.92 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="relative"
        >
          <div className="relative overflow-hidden rounded-[2.5rem] shadow-2xl shadow-medical-blue/20">
            <img
              src="https://images.unsplash.com/photo-1606811841689-23dfddce3e95?q=80&w=1200&auto=format&fit=crop"
              alt="Smile Arc Dental Clinic treatment room"
              className="h-[520px] w-full object-cover"
              loading="eager"
            />
          </div>
          <motion.div
            animate={{ y: [0, -16, 0] }}
            transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
            className="absolute -left-8 top-10 hidden rounded-2xl bg-white p-4 shadow-xl sm:block"
          >
            <div className="flex items-center gap-2">
              <div className="flex text-amber-400">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star key={i} size={14} fill="currentColor" strokeWidth={0} />
                ))}
              </div>
            </div>
            <p className="mt-1 text-xs font-semibold text-medical-blue">5.0 · 9 Google Reviews</p>
          </motion.div>
          <motion.div
            animate={{ y: [0, 14, 0] }}
            transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut', delay: 1 }}
            className="absolute -bottom-6 -right-4 hidden rounded-2xl bg-medical-blue p-5 text-white shadow-xl sm:block"
          >
            <p className="text-2xl font-heading font-bold">12+</p>
            <p className="text-xs text-white/80">Years of Trusted Care</p>
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}
