'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ArrowRight, Users, BookOpen, Star } from 'lucide-react'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faCircleCheck } from '@fortawesome/free-solid-svg-icons'

const stats = [
  { icon: Users,    value: '1200+', label: 'Bitiruvchilar'       },
  { icon: BookOpen, value: '8',     label: "Kurs yo'nalishlari"  },
  { icon: Star,     value: '4.9',   label: "O'rtacha baho"       },
]

const badges = [
  'Dasturlash', 'Veb dizayn', 'Grafik dizayn',
  'Robototexnika', 'Suniy intellekt', 'Python',
]

export default function Hero() {
  const [phone, setPhone]         = useState('')
  const [submitted, setSubmitted] = useState(false)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (phone.length > 8) setSubmitted(true)
  }

  return (
    <section className="relative min-h-screen flex items-center overflow-hidden pt-20 bg-white dark:bg-slate-900">
      {/* Decorative blobs */}
      <div className="absolute top-10 right-0 w-[280px] h-[280px] sm:w-[420px] sm:h-[420px] lg:w-[580px] lg:h-[580px] bg-primary-100 dark:bg-primary-950 blob opacity-40 -z-10" />
      <div className="absolute bottom-0 left-0 w-[200px] h-[200px] sm:w-[300px] sm:h-[300px] lg:w-[380px] lg:h-[380px] bg-accent-100 dark:bg-amber-950 blob opacity-30 -z-10" />

      {/* Subtle grid */}
      <div
        className="absolute inset-0 -z-10 opacity-[0.025] dark:opacity-[0.05]"
        style={{
          backgroundImage:
            'linear-gradient(#1D4ED8 1px, transparent 1px), linear-gradient(90deg, #1D4ED8 1px, transparent 1px)',
          backgroundSize: '48px 48px',
        }}
      />

      <div className="max-w-7xl mx-auto px-4 py-10 md:py-16 grid lg:grid-cols-2 gap-8 lg:gap-12 items-center w-full">

        {/* Left */}
        <div>
          <div className="hero-badge inline-flex items-center gap-2 bg-primary-50 dark:bg-primary-950 border border-primary-200 dark:border-primary-800 rounded-full px-4 py-2 text-xs md:text-sm font-medium text-primary-700 dark:text-primary-300 mb-5">
            <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
            Yangi o'quv yili boshlandi!
          </div>

          <h1 className="hero-title text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-extrabold leading-tight mb-5 text-slate-900 dark:text-white">
            9–17 yoshli bolalar uchun{' '}
            <span className="gradient-text">IT kurslari</span>
          </h1>

          <p className="hero-desc text-base md:text-lg text-slate-500 dark:text-slate-400 mb-6 leading-relaxed">
            Farzandingizni kelajak kasbiga tayyorlang. Amaliy darslar, tajribali
            o'qituvchilar va zamonaviy platforma orqali dasturlash va dizaynni o'rganing.
          </p>

          <div className="hero-badges flex flex-wrap gap-2 mb-7">
            {badges.map((b) => (
              <span
                key={b}
                className="bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-full px-3 py-1 text-xs md:text-sm text-slate-600 dark:text-slate-300 shadow-sm"
              >
                {b}
              </span>
            ))}
          </div>

          <div className="hero-form">
            <AnimatePresence mode="wait">
              {!submitted ? (
                <motion.form
                  key="form"
                  onSubmit={handleSubmit}
                  className="flex flex-col sm:flex-row gap-2.5 mb-4"
                  exit={{ opacity: 0, scale: 0.95 }}
                >
                  <input
                    type="tel"
                    placeholder="+998 __ ___-__-__"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    className="flex-1 border-2 border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-white rounded-2xl px-4 py-3.5 text-sm focus:outline-none focus:border-primary-500 transition placeholder:text-slate-400"
                  />
                  <motion.button
                    type="submit"
                    className="btn-primary flex items-center justify-center gap-2 !py-3.5"
                    whileHover={{ scale: 1.04 }}
                    whileTap={{ scale: 0.97 }}
                  >
                    Bepul sinov darsi <ArrowRight size={15} />
                  </motion.button>
                </motion.form>
              ) : (
                <motion.div
                  key="success"
                  initial={{ scale: 0.9, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  className="flex items-center gap-3 bg-green-50 dark:bg-green-950 border border-green-200 dark:border-green-800 rounded-2xl px-5 py-4 mb-4"
                >
                  <FontAwesomeIcon icon={faCircleCheck} className="text-green-500 w-5 h-5 flex-shrink-0" />
                  <span className="text-green-700 dark:text-green-300 font-medium text-sm">
                    Rahmat! Tez orada siz bilan bog'lanamiz.
                  </span>
                </motion.div>
              )}
            </AnimatePresence>

            <p className="text-xs text-slate-400 flex items-center gap-2">
              <FontAwesomeIcon icon={faCircleCheck} className="text-green-500 w-3 h-3 flex-shrink-0" />
              Hech qanday majburiyatsiz — faqat bepul sinov darsi
            </p>
          </div>

          <div className="hero-stats flex flex-wrap gap-6 mt-8 pt-8 border-t border-slate-100 dark:border-slate-800">
            {stats.map(({ icon: Icon, value, label }) => (
              <div key={label} className="flex items-center gap-3">
                <div className="w-10 h-10 bg-primary-50 dark:bg-primary-950 rounded-xl flex items-center justify-center">
                  <Icon size={18} className="text-primary-600 dark:text-primary-400" />
                </div>
                <div>
                  <div className="font-bold text-xl text-slate-900 dark:text-white font-display">{value}</div>
                  <div className="text-xs text-slate-500 dark:text-slate-400">{label}</div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Right — code card */}
        <div className="hero-card hidden lg:flex justify-center">
          <div className="relative w-full max-w-md">
            <motion.div
              className="bg-white dark:bg-slate-800 rounded-3xl shadow-2xl p-8 relative z-10 border border-slate-100 dark:border-slate-700"
              whileHover={{ y: -6 }}
              transition={{ type: 'spring', stiffness: 200 }}
            >
              {/* Browser dots */}
              <div className="flex items-center gap-2 mb-6">
                <div className="w-3 h-3 rounded-full bg-red-400" />
                <div className="w-3 h-3 rounded-full bg-yellow-400" />
                <div className="w-3 h-3 rounded-full bg-green-400" />
                <div className="flex-1 bg-slate-100 dark:bg-slate-700 rounded-full h-6 ml-2" />
              </div>

              <div className="space-y-3 font-mono text-sm">
                <div className="flex items-center gap-2">
                  <span className="text-slate-300 text-xs w-5">01</span>
                  <span className="text-purple-500">const</span>
                  <span className="text-primary-500">student</span>
                  <span className="text-slate-700 dark:text-slate-300">= {'{'}</span>
                </div>
                <div className="flex items-center gap-2 pl-5">
                  <span className="text-slate-300 text-xs w-5">02</span>
                  <span className="text-green-500">name</span>
                  <span className="text-slate-700 dark:text-slate-300">:</span>
                  <span className="text-accent-500">"Kamol"</span>
                  <span className="text-slate-700 dark:text-slate-300">,</span>
                </div>
                <div className="flex items-center gap-2 pl-5">
                  <span className="text-slate-300 text-xs w-5">03</span>
                  <span className="text-green-500">age</span>
                  <span className="text-slate-700 dark:text-slate-300">:</span>
                  <span className="text-accent-400">14</span>
                  <span className="text-slate-700 dark:text-slate-300">,</span>
                </div>
                <div className="flex items-center gap-2 pl-5">
                  <span className="text-slate-300 text-xs w-5">04</span>
                  <span className="text-green-500">academy</span>
                  <span className="text-slate-700 dark:text-slate-300">:</span>
                  <span className="text-accent-500">"Minar"</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-slate-300 text-xs w-5">05</span>
                  <span className="text-slate-700 dark:text-slate-300">{'}'}</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-slate-300 text-xs w-5">06</span>
                  <span className="text-purple-500">console</span>
                  <span className="text-slate-700 dark:text-slate-300">.</span>
                  <span className="text-primary-400">log</span>
                  <span className="text-slate-700 dark:text-slate-300">(</span>
                  <span className="text-accent-500">"Salom, dunyo!"</span>
                  <span className="text-slate-700 dark:text-slate-300">)</span>
                </div>
              </div>

              <div className="mt-6 bg-slate-900 rounded-xl p-4 text-green-400 font-mono text-sm">
                <span className="text-slate-500">$ </span>Salom, dunyo!
              </div>
            </motion.div>

            {/* Floating badge */}
            <motion.div
              className="absolute -left-8 top-12 bg-white dark:bg-slate-800 rounded-2xl shadow-xl border border-slate-100 dark:border-slate-700 px-4 py-3"
              animate={{ y: [0, -8, 0] }}
              transition={{ duration: 3.5, repeat: Infinity, ease: 'easeInOut' }}
            >
              <div className="text-xs text-slate-500 dark:text-slate-400">Darajangiz</div>
              <div className="font-bold text-primary-600 dark:text-primary-400 text-sm font-display">Junior Dev</div>
            </motion.div>

            <motion.div
              className="absolute -right-6 bottom-20 bg-white dark:bg-slate-800 rounded-2xl shadow-xl border border-slate-100 dark:border-slate-700 px-4 py-3"
              animate={{ y: [0, -8, 0] }}
              transition={{ duration: 3.5, repeat: Infinity, ease: 'easeInOut', delay: 1.5 }}
            >
              <div className="text-xs text-slate-500 dark:text-slate-400">Natija</div>
              <div className="font-bold text-accent-500 text-sm font-display">⭐ 4.9 / 5</div>
            </motion.div>
          </div>
        </div>
      </div>

      {/* Wave divider */}
      <div className="absolute bottom-0 left-0 right-0">
        <svg viewBox="0 0 1440 60" fill="none" xmlns="http://www.w3.org/2000/svg" className="block">
          <path
            d="M0 60L1440 60L1440 30C1200 0 960 60 720 30C480 0 240 60 0 30L0 60Z"
            className="fill-slate-50 dark:fill-slate-800"
          />
        </svg>
      </div>
    </section>
  )
}
