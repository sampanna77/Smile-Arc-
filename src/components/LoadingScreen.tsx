import { motion } from 'framer-motion'

export default function LoadingScreen() {
  return (
    <motion.div
      initial={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.6, ease: 'easeInOut' }}
      className="fixed inset-0 z-[100] flex items-center justify-center bg-white"
    >
      <div className="flex flex-col items-center gap-4">
        <svg width="72" height="40" viewBox="0 0 72 40" fill="none">
          <motion.path
            d="M4 8 Q36 40 68 8"
            stroke="#2CB1A6"
            strokeWidth="5"
            strokeLinecap="round"
            fill="none"
            initial={{ pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: 1.1, repeat: Infinity, repeatType: 'reverse', ease: 'easeInOut' }}
          />
        </svg>
        <p className="font-heading text-sm font-semibold tracking-wide text-medical-blue">
          Smile Arc Dental
        </p>
      </div>
    </motion.div>
  )
}
