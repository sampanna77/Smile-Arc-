import { motion } from 'framer-motion'
import { dentists } from '../data/data'

export default function Dentists() {
  return (
    <section className="bg-section py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <div className="mx-auto max-w-2xl text-center">
          <span className="section-eyebrow text-xs font-semibold uppercase text-teal">
            Our Specialists
          </span>
          <h2 className="arc-underline mt-4 font-heading text-3xl font-bold text-medical-blue sm:text-4xl">
            Meet Our Dentists
          </h2>
          <p className="mt-8 text-ink/70">
            An experienced, compassionate team dedicated to giving you a healthy, confident smile.
          </p>
        </div>

        <div className="mt-16 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {dentists.map((dentist, i) => (
            <motion.div
              key={dentist.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="group overflow-hidden rounded-3xl bg-white shadow-sm ring-1 ring-slate-100 transition-shadow duration-300 hover:shadow-xl"
            >
              <div className="relative overflow-hidden">
                <img
                  src={dentist.image}
                  alt={dentist.name}
                  loading="lazy"
                  className="h-64 w-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-medical-blue/60 via-transparent to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
              </div>
              <div className="p-6">
                <h3 className="font-heading font-semibold text-medical-blue">{dentist.name}</h3>
                <p className="mt-1 text-sm font-medium text-teal">{dentist.title}</p>
                <p className="mt-2 text-xs text-ink/60">{dentist.specialty}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
