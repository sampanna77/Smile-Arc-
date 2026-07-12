import { useState, type FormEvent } from 'react'
import { motion } from 'framer-motion'
import { CheckCircle2, Send } from 'lucide-react'
import { services } from '../data/data'

export default function AppointmentForm() {
  const [submitted, setSubmitted] = useState(false)

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    // Hook this up to your booking backend / email service.
    setSubmitted(true)
  }

  return (
    <section id="appointment" className="bg-white py-24 lg:py-32">
      <div className="mx-auto grid max-w-7xl items-center gap-16 px-6 lg:grid-cols-2 lg:px-10">
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.7 }}
        >
          <span className="section-eyebrow text-xs font-semibold uppercase text-teal">
            Book Your Visit
          </span>
          <h2 className="arc-underline mt-4 font-heading text-3xl font-bold text-medical-blue sm:text-4xl">
            Reserve Your Appointment
          </h2>
          <p className="mt-8 max-w-md text-ink/70">
            Fill in your details and our team will confirm your appointment within one business
            day. For urgent care, please call us directly.
          </p>
          <img
            src="https://images.unsplash.com/photo-1601000937972-1359eda13a8b?q=80&w=900&auto=format&fit=crop"
            alt="Smile Arc Dental Clinic reception"
            className="mt-10 hidden h-72 w-full rounded-3xl object-cover shadow-lg lg:block"
          />
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.7 }}
          className="rounded-3xl bg-section p-8 shadow-xl ring-1 ring-slate-100 sm:p-10"
        >
          {submitted ? (
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="flex flex-col items-center py-10 text-center"
            >
              <CheckCircle2 className="text-teal" size={48} />
              <h3 className="mt-4 font-heading text-xl font-semibold text-medical-blue">
                Request Received
              </h3>
              <p className="mt-2 text-sm text-ink/65">
                Thank you. Our team will call you shortly to confirm your appointment.
              </p>
              <button
                onClick={() => setSubmitted(false)}
                className="mt-6 text-sm font-semibold text-teal"
              >
                Book another appointment
              </button>
            </motion.div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-5">
              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label htmlFor="name" className="text-sm font-medium text-ink/70">
                    Full Name
                  </label>
                  <input
                    id="name"
                    required
                    type="text"
                    placeholder="Your full name"
                    className="mt-2 w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm outline-none transition-colors focus:border-teal"
                  />
                </div>
                <div>
                  <label htmlFor="phone" className="text-sm font-medium text-ink/70">
                    Phone Number
                  </label>
                  <input
                    id="phone"
                    required
                    type="tel"
                    placeholder="+977 ..."
                    className="mt-2 w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm outline-none transition-colors focus:border-teal"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="service" className="text-sm font-medium text-ink/70">
                  Service
                </label>
                <select
                  id="service"
                  required
                  defaultValue=""
                  className="mt-2 w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm outline-none transition-colors focus:border-teal"
                >
                  <option value="" disabled>
                    Select a service
                  </option>
                  {services.map((s) => (
                    <option key={s.title} value={s.title}>
                      {s.title}
                    </option>
                  ))}
                </select>
              </div>

              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label htmlFor="date" className="text-sm font-medium text-ink/70">
                    Preferred Date
                  </label>
                  <input
                    id="date"
                    required
                    type="date"
                    className="mt-2 w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm outline-none transition-colors focus:border-teal"
                  />
                </div>
                <div>
                  <label htmlFor="time" className="text-sm font-medium text-ink/70">
                    Preferred Time
                  </label>
                  <input
                    id="time"
                    required
                    type="time"
                    className="mt-2 w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm outline-none transition-colors focus:border-teal"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="notes" className="text-sm font-medium text-ink/70">
                  Notes (optional)
                </label>
                <textarea
                  id="notes"
                  rows={3}
                  placeholder="Tell us about your concern..."
                  className="mt-2 w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm outline-none transition-colors focus:border-teal"
                />
              </div>

              <button
                type="submit"
                className="btn-ripple flex w-full items-center justify-center gap-2 rounded-full bg-arc-gradient px-8 py-4 font-semibold text-white shadow-lg shadow-medical-blue/25 transition-transform hover:-translate-y-0.5"
              >
                <Send size={18} /> Request Appointment
              </button>
            </form>
          )}
        </motion.div>
      </div>
    </section>
  )
}
