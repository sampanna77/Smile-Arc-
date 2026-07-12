import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Star, Quote, ChevronLeft, ChevronRight } from 'lucide-react'
import { testimonials } from '../data/data'

export default function Testimonials() {
  const [index, setIndex] = useState(0)
  const [paused, setPaused] = useState(false)

  useEffect(() => {
    if (paused) return
    const id = setInterval(() => setIndex((i) => (i + 1) % testimonials.length), 5000)
    return () => clearInterval(id)
  }, [paused])

  const current = testimonials[index]

  return (
    <section
      id="reviews"
      className="relative overflow-hidden bg-arc-gradient-soft py-24 lg:py-32"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      <div className="mx-auto max-w-4xl px-6 text-center lg:px-10">
        <span className="section-eyebrow text-xs font-semibold uppercase text-teal">
          Patient Stories
        </span>
        <h2 className="arc-underline mt-4 font-heading text-3xl font-bold text-medical-blue sm:text-4xl">
          Loved by Our Patients
        </h2>
        <p className="mt-4 flex items-center justify-center gap-2 text-sm font-medium text-ink/70">
          <span className="flex text-amber-400">
            {Array.from({ length: 5 }).map((_, i) => (
              <Star key={i} size={16} fill="currentColor" strokeWidth={0} />
            ))}
          </span>
          5.0 rating from 9 Google reviews
        </p>

        <div className="relative mt-14 min-h-[280px]">
          <AnimatePresence mode="wait">
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -30 }}
              transition={{ duration: 0.5 }}
              className="rounded-3xl bg-white p-10 shadow-xl"
            >
              <Quote className="mx-auto text-teal/40" size={36} />
              <p className="mt-4 text-lg text-ink/80">{current.review}</p>
              <div className="mt-6 flex items-center justify-center gap-3">
                <img
                  src={current.photo}
                  alt={current.name}
                  className="h-12 w-12 rounded-full object-cover"
                />
                <div className="text-left">
                  <p className="font-heading text-sm font-semibold text-medical-blue">
                    {current.name}
                  </p>
                  <div className="flex text-amber-400">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <Star key={i} size={12} fill="currentColor" strokeWidth={0} />
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        <div className="mt-8 flex items-center justify-center gap-4">
          <button
            onClick={() => setIndex((i) => (i - 1 + testimonials.length) % testimonials.length)}
            aria-label="Previous testimonial"
            className="flex h-10 w-10 items-center justify-center rounded-full bg-white text-medical-blue shadow-md hover:bg-medical-blue hover:text-white transition-colors"
          >
            <ChevronLeft size={18} />
          </button>
          <div className="flex gap-2">
            {testimonials.map((_, i) => (
              <button
                key={i}
                onClick={() => setIndex(i)}
                aria-label={`Go to testimonial ${i + 1}`}
                className={`h-2 rounded-full transition-all ${
                  i === index ? 'w-6 bg-teal' : 'w-2 bg-teal/30'
                }`}
              />
            ))}
          </div>
          <button
            onClick={() => setIndex((i) => (i + 1) % testimonials.length)}
            aria-label="Next testimonial"
            className="flex h-10 w-10 items-center justify-center rounded-full bg-white text-medical-blue shadow-md hover:bg-medical-blue hover:text-white transition-colors"
          >
            <ChevronRight size={18} />
          </button>
        </div>
      </div>
    </section>
  )
}
