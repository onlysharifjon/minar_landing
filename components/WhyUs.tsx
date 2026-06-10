'use client'

import { useEffect, useRef, useState } from 'react'
import { motion, useInView } from 'framer-motion'
import { ShieldCheck, Lightbulb, Users, Award, Clock, TrendingUp } from 'lucide-react'
import { FadeInUp, staggerContainer, fadeUpItem } from './AnimatedSection'

const reasons = [
  { icon: ShieldCheck, color: 'text-primary-600 dark:text-primary-400',  bg: 'bg-primary-50 dark:bg-primary-950',   title: "Sertifikatlangan ta'lim",    desc: "Kurs tugagach xalqaro standartlarga mos sertifikat beriladi." },
  { icon: Users,       color: 'text-violet-600 dark:text-violet-400',    bg: 'bg-violet-50 dark:bg-violet-950',     title: "Har kursda 2 ta o'qituvchi", desc: "Asosiy o'qituvchi + yordamchi. Hech bir savol javobsiz qolmaydi." },
  { icon: Lightbulb,   color: 'text-accent-600 dark:text-accent-400',    bg: 'bg-accent-50 dark:bg-amber-950',      title: 'Amaliy yondashuv',            desc: "Nazariy bilim 20%, amaliy ish 80%. Har darsda real loyiha." },
  { icon: TrendingUp,  color: 'text-emerald-600 dark:text-emerald-400',  bg: 'bg-emerald-50 dark:bg-emerald-950',   title: 'Oylik rivojlanish hisoboti',  desc: "Ota-onalar har oyda rivojlanish haqida hisobot oladi." },
  { icon: Clock,       color: 'text-orange-600 dark:text-orange-400',    bg: 'bg-orange-50 dark:bg-orange-950',     title: 'Qulay dars jadvali',          desc: "Maktab vaqtiga mos jadval. Dam olish kunlarida ham darslar." },
  { icon: Award,       color: 'text-rose-600 dark:text-rose-400',        bg: 'bg-rose-50 dark:bg-rose-950',         title: 'Olimpiadaga tayyorlov',       desc: "IT olimpiadalar va hackaton musobaqalariga tayyorlash." },
]

const counters = [
  { value: 5,    suffix: '+', label: 'Yil tajriba',     bg: 'bg-primary-600',  text: 'text-white' },
  { value: 5,    suffix: '',  label: 'Toshkent filiali', bg: 'bg-accent-500',   text: 'text-white' },
  { value: 1200, suffix: '+', label: 'Bitiruvchilar',    bg: 'bg-emerald-600',  text: 'text-white' },
  { value: 98,   suffix: '%', label: 'Ota-onalar mamnun',bg: 'bg-violet-600',   text: 'text-white' },
]

function AnimatedCounter({ value, suffix }: { value: number; suffix: string }) {
  const [count, setCount] = useState(0)
  const ref    = useRef<HTMLDivElement>(null)
  const inView = useInView(ref, { once: true })

  useEffect(() => {
    if (!inView) return
    let start = 0
    const step  = Math.ceil(value / (1600 / 16))
    const timer = setInterval(() => {
      start = Math.min(start + step, value)
      setCount(start)
      if (start >= value) clearInterval(timer)
    }, 16)
    return () => clearInterval(timer)
  }, [inView, value])

  return (
    <div ref={ref} className="text-3xl md:text-4xl font-extrabold text-white font-display mb-1">
      {count.toLocaleString()}{suffix}
    </div>
  )
}

export default function WhyUs() {
  return (
    <section id="why-us" className="py-16 md:py-24 bg-slate-50 dark:bg-slate-800">
      <div className="max-w-7xl mx-auto px-4">
        <FadeInUp>
          <p className="section-badge">Nima uchun biz?</p>
          <h2 className="section-title text-slate-900 dark:text-white">
            Minar Academy — bu faqat kurs emas,{' '}
            <span className="gradient-text">bu istiqbol</span>
          </h2>
          <p className="section-subtitle">
            Biz bolalarni nafaqat dasturlashga, balki mantiqiy fikrlash va ijodkorlikka o'rgatamiz.
          </p>
        </FadeInUp>

        {/* Bento-style counters */}
        <motion.div
          className="grid grid-cols-2 lg:grid-cols-4 gap-3 md:gap-4 mb-12"
          variants={staggerContainer}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.1 }}
        >
          {counters.map(({ value, suffix, label, bg, text }) => (
            <motion.div
              key={label}
              variants={fadeUpItem}
              whileHover={{ y: -4, scale: 1.02 }}
              className={`${bg} rounded-2xl md:rounded-3xl p-5 md:p-7 text-center shadow-lg`}
            >
              <AnimatedCounter value={value} suffix={suffix} />
              <div className={`text-xs md:text-sm font-medium ${text} opacity-80`}>{label}</div>
            </motion.div>
          ))}
        </motion.div>

        {/* Reasons grid */}
        <motion.div
          className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-5"
          variants={staggerContainer}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.1 }}
        >
          {reasons.map((r) => {
            const Icon = r.icon
            return (
              <motion.div
                key={r.title}
                variants={fadeUpItem}
                whileHover={{ y: -5 }}
                className="bg-white dark:bg-slate-900 rounded-2xl md:rounded-3xl p-5 md:p-7 border border-slate-100 dark:border-slate-700 hover:border-primary-200 dark:hover:border-primary-800 transition-all duration-300 shadow-sm"
              >
                <div className={`w-12 h-12 md:w-14 md:h-14 ${r.bg} rounded-xl md:rounded-2xl flex items-center justify-center mb-4`}>
                  <Icon size={22} className={r.color} />
                </div>
                <h3 className="text-base md:text-lg font-bold text-slate-900 dark:text-white mb-2 font-display">
                  {r.title}
                </h3>
                <p className="text-slate-500 dark:text-slate-400 text-sm leading-relaxed">{r.desc}</p>
              </motion.div>
            )
          })}
        </motion.div>
      </div>
    </section>
  )
}
