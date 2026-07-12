import { motion } from 'framer-motion'
import { Microscope, ShieldCheck, Clock, Heart } from 'lucide-react'

const features = [
  {
    icon: Microscope,
    title: 'Advanced Technology',
    description:
      'Digital X-rays, intraoral scanning, and precision tools deliver accurate, efficient treatment.',
  },
  {
    icon: ShieldCheck,
    title: 'Strict Sterilization',
    description:
      'Hospital-grade sterilization protocols keep every instrument and surface medically clean.',
  },
  {
    icon: Clock,
    title: 'Minimal Wait Times',
    description:
      'Thoughtful scheduling means your appointment starts on time, every time.',
  },
  {
    icon: Heart,
    title: 'Patient-First Philosophy',
    description:
      'We listen first, explain clearly, and design treatment around your comfort and goals.',
  },
]

export default function WhyChooseUs() {
  return (
    <section className="relative overflow-hidden bg-white py-24 lg:py-32">
      <div className="mx-auto grid max-w-7xl items-center gap-16 px-6 lg:grid-cols-2 lg:px-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.7 }}
        >
          <span className="section-eyebrow text-xs font-semibold uppercase text-teal">
            Why Choose Smile Arc
          </span>
          <h2 className="arc-underline mt-4 font-heading text-3xl font-bold text-medical-blue sm:text-4xl">
            Trusted, Modern, Comfortable
          </h2>

          <div className="mt-12 space-y-8">
            {features.map((feature, i) => (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="flex gap-5"
              >
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-arc-gradient text-white shadow-md shadow-medical-blue/20">
                  <feature.icon size={20} />
                </div>
                <div>
                  <h3 className="font-heading font-semibold text-medical-blue">{feature.title}</h3>
                  <p className="mt-1 text-sm text-ink/65">{feature.description}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.8 }}
          className="relative"
        >
          <img
            src="https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?q=80&w=1000&auto=format&fit=crop"
            alt="Modern dental treatment chair at Smile Arc"
            className="h-[560px] w-full rounded-[2.5rem] object-cover shadow-2xl"
          />
          <motion.div
            animate={{ y: [0, -12, 0] }}
            transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
            className="absolute -left-6 bottom-10 hidden rounded-2xl bg-white p-5 shadow-xl sm:block"
          >
            <p className="font-heading text-2xl font-bold text-teal">100%</p>
            <p className="text-xs text-ink/60">Sterilized Equipment</p>
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}
