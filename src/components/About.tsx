import { motion } from 'framer-motion'
import { CheckCircle2 } from 'lucide-react'
import AnimatedCounter from './AnimatedCounter'
import { stats } from '../data/data'

const points = [
  'Advanced digital imaging & pain-free technology',
  'Sterile, medical-grade environment',
  'Personalized treatment plans for every patient',
  'Transparent pricing, no hidden costs',
]

export default function About() {
  return (
    <section id="about" className="bg-white py-24 lg:py-32">
      <div className="mx-auto grid max-w-7xl items-center gap-16 px-6 lg:grid-cols-2 lg:px-10">
        <motion.div
          initial={{ opacity: 0, x: -40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.7 }}
          className="relative"
        >
          <div className="grid grid-cols-2 gap-4">
            <img
              src="https://images.unsplash.com/photo-1629909613654-28e377c37b09?q=80&w=800&auto=format&fit=crop"
              alt="Smile Arc dental team at work"
              className="h-64 w-full rounded-3xl object-cover shadow-lg"
            />
            <img
              src="https://images.unsplash.com/photo-1588776814546-1ffcf47267a5?q=80&w=800&auto=format&fit=crop"
              alt="Modern dental equipment"
              className="mt-10 h-64 w-full rounded-3xl object-cover shadow-lg"
            />
          </div>
          <div className="absolute -bottom-8 left-1/2 w-[85%] -translate-x-1/2 rounded-2xl bg-medical-blue p-6 text-white shadow-2xl">
            <p className="font-heading text-lg font-semibold">"Every smile deserves an arc of care."</p>
            <p className="mt-1 text-sm text-white/70">— Dr. Kareen Shrestha, Founder</p>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.7 }}
        >
          <span className="section-eyebrow text-xs font-semibold uppercase text-teal">
            About Our Clinic
          </span>
          <h2 className="arc-underline mt-4 font-heading text-3xl font-bold text-medical-blue sm:text-4xl">
            Care Designed Around You
          </h2>
          <p className="mt-8 text-ink/70">
            For over a decade, Smile Arc Dental Clinic has been Lalitpur's trusted destination
            for premium dental care. Our team combines clinical precision with genuine warmth,
            ensuring every visit feels calm, transparent, and comfortable — from routine
            checkups to complete smile transformations.
          </p>

          <ul className="mt-8 space-y-4">
            {points.map((point) => (
              <li key={point} className="flex items-start gap-3">
                <CheckCircle2 className="mt-0.5 shrink-0 text-teal" size={20} />
                <span className="text-ink/80">{point}</span>
              </li>
            ))}
          </ul>

          <div className="mt-12 grid grid-cols-2 gap-8 border-t border-slate-100 pt-8 sm:grid-cols-4">
            {stats.map((stat) => (
              <div key={stat.label}>
                <AnimatedCounter value={stat.value} suffix={stat.suffix} />
                <p className="mt-1 text-xs font-medium text-ink/60">{stat.label}</p>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}
