'use client'

import { useEffect, useRef, useState } from 'react'
import { motion, useInView } from 'framer-motion'
import { Star, Quote } from 'lucide-react'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faUser, faUserTie } from '@fortawesome/free-solid-svg-icons'
import type { IconDefinition } from '@fortawesome/fontawesome-svg-core'
import { FadeInUp, staggerContainer, fadeUpItem } from './AnimatedSection'
import { StarPattern } from './Brand'

const counters = [
  { value: 500, suffix: '+', label: 'Bitiruvchilar' },
  { value: 850, suffix: '+', label: 'Yaratilgan loyihalar' },
  { value: 92,  suffix: '%', label: 'Ishga / amaliyotga joylashish' },
]

const testimonials: {
  name: string; role: string; faIcon: IconDefinition; stars: number; text: string; course: string;
}[] = [
  {
    name: 'Dilnoza Yusupova',
    role: "O'g'lining onasi · 13 yosh",
    faIcon: faUser,
    stars: 5,
    text: "O'g'lim Minar Academy'da Python o'rgandi va o'zining birinchi o'yinini yaratdi. Mentorlar juda e'tiborli, guruh kichik bo'lgani uchun har bir bola ko'rinadi.",
    course: 'Python',
  },
  {
    name: 'Behruz Xasanov',
    role: "Qizining otasi · 10 yosh",
    faIcon: faUserTie,
    stars: 5,
    text: "Qizim Scratch kursida juda qiziqib qatnashdi. Buxoro markazida shunday zamonaviy IT markazi borligidan xursandmiz. Sinov darsi bizni ishontirdi.",
    course: 'Scratch',
  },
  {
    name: 'Mohira Karimova',
    role: "O'g'lining onasi · 15 yosh",
    faIcon: faUser,
    stars: 5,
    text: "O'g'lim Frontend kursini tugatib, sertifikat oldi va hozir kichik buyurtmalar bajaryapti. Portfolio loyihalari unga juda yordam berdi.",
    course: 'Frontend',
  },
]

function AnimatedCounter({ value, suffix }: { value: number; suffix: string }) {
  const [count, setCount] = useState(0)
  const ref    = useRef<HTMLDivElement>(null)
  const inView = useInView(ref, { once: true, amount: 0.4 })

  useEffect(() => {
    if (!inView) return
    let start = 0
    const step  = Math.ceil(value / (1500 / 16))
    const timer = setInterval(() => {
      start = Math.min(start + step, value)
      setCount(start)
      if (start >= value) clearInterval(timer)
    }, 16)
    return () => clearInterval(timer)
  }, [inView, value])

  return (
    <div ref={ref} className="text-5xl md:text-6xl font-bold gradient-text font-display mb-2">
      {count.toLocaleString('ru-RU')}{suffix}
    </div>
  )
}

function StarRating({ count }: { count: number }) {
  return (
    <div className="flex gap-0.5">
      {Array.from({ length: count }).map((_, i) => (
        <Star key={i} size={15} className="text-gold fill-gold" />
      ))}
    </div>
  )
}

export default function Testimonials() {
  return (
    <section id="reviews" className="relative py-20 md:py-28 bg-navy-900 overflow-hidden">
      <StarPattern opacity={0.06} />
      <div className="absolute top-0 right-1/4 w-96 h-96 rounded-full bg-primary-600/15 blur-[120px]" />

      <div className="relative max-w-7xl mx-auto px-4">
        <FadeInUp className="text-center mb-14">
          <span className="section-badge">Natijalar</span>
          <h2 className="section-title text-white mx-auto">
            Bizning <span className="gradient-text">natijalarimiz</span>
          </h2>
          <p className="section-subtitle text-white/65 mx-auto">
            Raqamlar va ota-onalarning haqiqiy sharhlari biz haqimizda gapiradi.
          </p>
        </FadeInUp>

        {/* Counters */}
        <motion.div
          className="grid grid-cols-1 sm:grid-cols-3 gap-5 mb-16"
          variants={staggerContainer}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.3 }}
        >
          {counters.map((c) => (
            <motion.div
              key={c.label}
              variants={fadeUpItem}
              className="rounded-4xl bg-white/[0.04] border border-white/10 p-8 text-center backdrop-blur"
            >
              <AnimatedCounter value={c.value} suffix={c.suffix} />
              <div className="text-sm md:text-base font-medium text-white/70">{c.label}</div>
            </motion.div>
          ))}
        </motion.div>

        {/* Testimonials */}
        <motion.div
          className="grid md:grid-cols-3 gap-5"
          variants={staggerContainer}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.15 }}
        >
          {testimonials.map((t) => (
            <motion.div
              key={t.name}
              variants={fadeUpItem}
              whileHover={{ y: -5 }}
              className="rounded-4xl bg-white/[0.04] border border-white/10 p-7 backdrop-blur transition-colors hover:border-accent-500/40"
            >
              <div className="flex items-center justify-between mb-4">
                <StarRating count={t.stars} />
                <Quote size={22} className="text-white/15" />
              </div>

              <p className="text-white/80 text-sm leading-relaxed mb-6">&ldquo;{t.text}&rdquo;</p>

              <div className="flex items-center gap-3 pt-5 border-t border-white/10">
                <div className="w-11 h-11 rounded-2xl bg-gradient-to-br from-primary-500 to-accent-500 flex items-center justify-center flex-shrink-0">
                  <FontAwesomeIcon icon={t.faIcon} className="text-white w-4 h-4" />
                </div>
                <div className="min-w-0">
                  <div className="font-bold text-white text-sm font-display truncate">{t.name}</div>
                  <div className="text-white/55 text-xs truncate">{t.role}</div>
                </div>
                <span className="ml-auto bg-accent-500/15 text-accent-300 text-xs font-medium rounded-full px-3 py-1 whitespace-nowrap">
                  {t.course}
                </span>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
