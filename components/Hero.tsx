'use client'

import { motion } from 'framer-motion'
import { ArrowRight, GraduationCap, CalendarCheck, MapPin } from 'lucide-react'
import { StarPattern } from './Brand'

const trust = [
  { icon: GraduationCap, text: '500+ bitiruvchi' },
  { icon: CalendarCheck, text: '4 yillik tajriba' },
  { icon: MapPin,        text: 'Buxoro markazida' },
]

const floatTags = ['Python', 'Scratch', 'Robototexnika', 'Frontend', 'Dizayn']

export default function Hero() {
  return (
    <section
      id="top"
      className="relative overflow-hidden bg-navy-900 pt-28 pb-20 md:pt-36 md:pb-28"
    >
      {/* Islamic geometric star texture */}
      <StarPattern opacity={0.07} />

      {/* Glow accents */}
      <div className="absolute -top-24 -right-24 w-[480px] h-[480px] rounded-full bg-primary-600/25 blur-[120px] -z-0" />
      <div className="absolute -bottom-32 -left-24 w-[420px] h-[420px] rounded-full bg-accent-500/15 blur-[120px] -z-0" />

      <div className="relative max-w-5xl mx-auto px-4 text-center">
        {/* Badge */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="inline-flex items-center gap-2 bg-white/10 border border-white/15 rounded-full px-4 py-2 text-xs md:text-sm font-medium text-white/90 mb-7 backdrop-blur"
        >
          <span className="w-2 h-2 bg-accent-400 rounded-full animate-pulse" />
          Yangi o&apos;quv guruhlari ochildi — Buxoro
        </motion.div>

        {/* H1 */}
        <motion.h1
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.05 }}
          className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white leading-[1.08] mb-6"
        >
          Farzandingiz kelajak kasbini{' '}
          <span className="gradient-text">bugun o&apos;rgansin!</span>
        </motion.h1>

        {/* Subtext */}
        <motion.p
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.15 }}
          className="text-lg md:text-xl text-white/70 max-w-2xl mx-auto mb-9 leading-relaxed"
        >
          7–17 yoshdagi bolalar uchun dasturlash, dizayn va robototexnika kurslari
        </motion.p>

        {/* CTAs */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.25 }}
          className="flex flex-col sm:flex-row gap-3 justify-center items-center mb-10"
        >
          <motion.a
            href="#lead"
            className="btn-accent w-full sm:w-auto"
            whileHover={{ scale: 1.04 }}
            whileTap={{ scale: 0.97 }}
          >
            Bepul sinov darsiga yozilish <ArrowRight size={18} />
          </motion.a>
          <a href="#courses" className="btn-outline w-full sm:w-auto">
            Kurslar bilan tanishish
          </a>
        </motion.div>

        {/* Trust line */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.35 }}
          className="flex flex-wrap justify-center items-center gap-x-6 gap-y-3 text-white/80"
        >
          {trust.map(({ icon: Icon, text }, i) => (
            <div key={text} className="flex items-center gap-2">
              {i > 0 && <span className="hidden sm:block text-white/25 mr-4">·</span>}
              <Icon size={16} className="text-accent-400" />
              <span className="text-sm font-medium">{text}</span>
            </div>
          ))}
        </motion.div>

        {/* Floating course tags */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="flex flex-wrap justify-center gap-2.5 mt-12"
        >
          {floatTags.map((t) => (
            <span
              key={t}
              className="bg-white/5 border border-white/10 text-white/70 rounded-full px-4 py-1.5 text-sm"
            >
              {t}
            </span>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
