'use client'

import { motion } from 'framer-motion'
import Link from 'next/link'

export default function NotFound() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-primary-50 via-white to-purple-50 flex items-center justify-center px-4">
      <motion.div
        className="text-center max-w-lg"
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      >
        {/* Logo */}
        <Link href="/" className="inline-flex items-center gap-2 mb-10">
          <div className="w-10 h-10 bg-primary-600 rounded-xl flex items-center justify-center text-white font-bold text-lg">
            M
          </div>
          <span className="font-bold text-xl text-gray-900">
            Minar <span className="text-primary-600">Academy</span>
          </span>
        </Link>

        {/* 404 number */}
        <motion.div
          className="text-[120px] sm:text-[160px] font-extrabold leading-none"
          style={{
            background: 'linear-gradient(135deg, #0d84ff 0%, #7c3aed 100%)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            backgroundClip: 'text',
          }}
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.1, type: 'spring', stiffness: 150 }}
        >
          404
        </motion.div>

        <motion.h1
          className="text-2xl sm:text-3xl font-bold text-gray-900 mb-3"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
        >
          Sahifa topilmadi
        </motion.h1>

        <motion.p
          className="text-gray-500 mb-8 leading-relaxed"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4 }}
        >
          Siz izlayotgan sahifa mavjud emas yoki ko'chirilgan.
          Bosh sahifaga qaytib, davom eting.
        </motion.p>

        <motion.div
          className="flex flex-col sm:flex-row gap-3 justify-center"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
        >
          <Link
            href="/"
            className="bg-primary-600 text-white font-semibold px-8 py-3.5 rounded-2xl hover:bg-primary-700 transition-colors shadow-lg"
          >
            Bosh sahifaga qaytish
          </Link>
          <a
            href="tel:+998781234567"
            className="border-2 border-primary-200 text-primary-600 font-semibold px-8 py-3.5 rounded-2xl hover:bg-primary-50 transition-colors"
          >
            Qo'ng'iroq qilish
          </a>
        </motion.div>
      </motion.div>
    </div>
  )
}
