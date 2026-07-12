import { motion } from 'framer-motion'
import { services } from '../data/data'

export default function Services() {
  return (
    <section id="services" className="bg-section py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <div className="mx-auto max-w-2xl text-center">
          <span className="section-eyebrow text-xs font-semibold uppercase text-teal">
            What We Offer
          </span>
          <h2 className="arc-underline mt-4 font-heading text-3xl font-bold text-medical-blue sm:text-4xl">
            Comprehensive Dental Services
          </h2>
          <p className="mt-8 text-ink/70">
            From preventive checkups to complete smile transformations, every treatment is
            delivered with precision, comfort, and care.
          </p>
        </div>

        <div className="mt-16 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((service, i) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.5, delay: (i % 3) * 0.1 }}
              className="card-glow group rounded-3xl bg-white p-8 shadow-sm ring-1 ring-slate-100"
            >
              <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-mint text-medical-blue transition-colors duration-300 group-hover:bg-arc-gradient group-hover:text-white">
                <service.icon size={26} />
              </div>
              <h3 className="mt-6 font-heading text-lg font-semibold text-medical-blue">
                {service.title}
              </h3>
              <p className="mt-2 text-sm text-ink/65">{service.description}</p>
              <a
                href="#appointment"
                className="mt-5 inline-block text-sm font-semibold text-teal transition-transform group-hover:translate-x-1"
              >
                Book this service →
              </a>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
