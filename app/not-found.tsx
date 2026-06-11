'use client'

import { motion } from 'framer-motion'
import Link from 'next/link'
import { Logo } from '@/components/Brand'
import { StarPattern } from '@/components/Brand'

export default function NotFound() {
  return (
    <div className="relative min-h-screen overflow-hidden bg-navy-900 flex items-center justify-center px-4">
      <StarPattern opacity={0.07} />
      <div className="absolute -top-20 right-1/4 w-96 h-96 rounded-full bg-primary-600/20 blur-[120px]" />

      <motion.div
        className="relative text-center max-w-lg"
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      >
        <Link href="/" className="inline-flex mb-10">
          <Logo light size={42} />
        </Link>

        <motion.div
          className="text-[120px] sm:text-[160px] font-bold leading-none gradient-text font-display"
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.1, type: 'spring', stiffness: 150 }}
        >
          404
        </motion.div>

        <h1 className="text-2xl sm:text-3xl font-bold text-white mb-3 font-display">
          Sahifa topilmadi
        </h1>
        <p className="text-white/60 mb-8 leading-relaxed">
          Siz izlayotgan sahifa mavjud emas yoki ko&apos;chirilgan. Bosh sahifaga qaytib, davom eting.
        </p>

        <div className="flex flex-col sm:flex-row gap-3 justify-center">
          <Link href="/" className="btn-accent">
            Bosh sahifaga qaytish
          </Link>
          <a href="tel:+998901234567" className="btn-outline">
            Qo&apos;ng&apos;iroq qilish
          </a>
        </div>
      </motion.div>
    </div>
  )
}
