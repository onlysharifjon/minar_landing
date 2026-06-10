'use client'

import { motion } from 'framer-motion'
import { Smartphone, Trophy, ClipboardList, MessageCircle, BarChart3, Bell } from 'lucide-react'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faTrophy, faCode, faPalette, faBolt, faBullseye, faStar } from '@fortawesome/free-solid-svg-icons'
import { FadeInUp, staggerContainer, fadeUpItem, slideInRight } from './AnimatedSection'

const features = [
  { icon: ClipboardList, title: 'Darslar va uy vazifalari',  desc: "Barcha materiallar platformada.",              color: 'text-primary-600 dark:text-primary-400',   bg: 'bg-primary-50 dark:bg-primary-950'  },
  { icon: Trophy,        title: 'Ball va yutuqlar tizimi',   desc: "Liderlar jadvalida o'rningizni egallang.",     color: 'text-accent-500 dark:text-accent-400',    bg: 'bg-accent-50 dark:bg-amber-950'     },
  { icon: BarChart3,     title: 'Rivojlanish statistikasi',  desc: "Oylik hisobotlar orqali kuzating.",            color: 'text-emerald-600 dark:text-emerald-400',  bg: 'bg-emerald-50 dark:bg-emerald-950'  },
  { icon: MessageCircle, title: 'Yordamchi bilan aloqa',     desc: '24/7 savollaringizga javob oling.',            color: 'text-violet-600 dark:text-violet-400',    bg: 'bg-violet-50 dark:bg-violet-950'    },
  { icon: Bell,          title: 'Eslatmalar',                desc: 'Dars vaqti haqida bildirishnomalar.',          color: 'text-orange-600 dark:text-orange-400',    bg: 'bg-orange-50 dark:bg-orange-950'    },
  { icon: Smartphone,    title: 'Mobil ilova',               desc: 'iOS va Android uchun maxsus ilova.',           color: 'text-teal-600 dark:text-teal-400',         bg: 'bg-teal-50 dark:bg-teal-950'        },
]

const tasks = [
  { faIcon: faCode,    title: 'Python: Funksiyalar', status: 'Bajarilmagan', color: 'bg-accent-50 dark:bg-amber-950 border-accent-200 dark:border-amber-800',   dot: 'bg-accent-400' },
  { faIcon: faPalette, title: 'CSS Animatsiya',      status: 'Topshirildi',  color: 'bg-emerald-50 dark:bg-emerald-950 border-emerald-200 dark:border-emerald-800', dot: 'bg-emerald-400' },
  { faIcon: faBolt,    title: 'JS: Array usullari',  status: 'Bajarilmagan', color: 'bg-primary-50 dark:bg-primary-950 border-primary-200 dark:border-primary-800', dot: 'bg-primary-400' },
]

export default function Platform() {
  return (
    <section id="platform" className="py-16 md:py-24 bg-white dark:bg-slate-900 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4">
        <FadeInUp>
          <p className="section-badge">Online Platforma</p>
          <h2 className="section-title text-slate-900 dark:text-white">
            <span className="gradient-text">Minar Space</span> — shaxsiy kabineting
          </h2>
          <p className="section-subtitle">
            O'quvchilar va ota-onalar uchun maxsus ishlab chiqilgan platforma.
          </p>
        </FadeInUp>

        <div className="grid lg:grid-cols-2 gap-8 lg:gap-16 items-center">
          {/* Features grid */}
          <motion.div
            className="grid grid-cols-2 gap-3 md:gap-4"
            variants={staggerContainer}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.1 }}
          >
            {features.map((f) => {
              const Icon = f.icon
              return (
                <motion.div
                  key={f.title}
                  variants={fadeUpItem}
                  whileHover={{ y: -4 }}
                  className="p-4 md:p-5 rounded-2xl border border-slate-100 dark:border-slate-700 hover:border-primary-200 dark:hover:border-primary-800 transition-colors bg-white dark:bg-slate-800 shadow-sm"
                >
                  <div className={`w-10 h-10 md:w-11 md:h-11 ${f.bg} rounded-xl flex items-center justify-center mb-3`}>
                    <Icon size={20} className={f.color} />
                  </div>
                  <h3 className="font-bold text-slate-900 dark:text-white mb-1 text-xs md:text-sm leading-snug font-display">
                    {f.title}
                  </h3>
                  <p className="text-slate-500 dark:text-slate-400 text-xs leading-relaxed hidden sm:block">{f.desc}</p>
                </motion.div>
              )
            })}
          </motion.div>

          {/* Phone mockup */}
          <motion.div
            className="flex justify-center"
            variants={slideInRight}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.1 }}
          >
            <div className="relative">
              <div className="w-60 sm:w-64 md:w-72 bg-slate-900 rounded-[2.5rem] md:rounded-[3rem] p-2.5 md:p-3 shadow-2xl">
                <div className="bg-white dark:bg-slate-800 rounded-[2rem] md:rounded-[2.5rem] overflow-hidden" style={{ height: 'clamp(420px, 60vw, 580px)' }}>
                  {/* Status bar */}
                  <div className="bg-primary-600 px-4 md:px-6 pt-4 md:pt-6 pb-6 md:pb-8">
                    <div className="flex justify-between text-white text-xs mb-3 opacity-75">
                      <span>9:41</span><span>●●●</span>
                    </div>
                    <div className="text-white font-bold text-base md:text-lg mb-1 font-display">Salom, Kamol!</div>
                    <div className="text-primary-200 text-xs md:text-sm">Bugun 2 ta vazifang bor</div>

                    <div className="bg-white/20 backdrop-blur rounded-xl md:rounded-2xl p-3 md:p-4 mt-3 flex items-center justify-between">
                      <div>
                        <div className="text-white/70 text-xs">Jami ballar</div>
                        <div className="text-white font-bold text-xl md:text-2xl font-display">1,240</div>
                      </div>
                      <FontAwesomeIcon icon={faTrophy} className="text-accent-300 w-6 h-6 md:w-8 md:h-8" />
                    </div>
                  </div>

                  {/* Tasks */}
                  <div className="px-3 md:px-4 py-3 md:py-4 space-y-2 -mt-3">
                    {tasks.map((task) => (
                      <div key={task.title} className={`${task.color} border rounded-xl p-2.5 flex items-center gap-2`}>
                        <div className="w-7 h-7 bg-white/70 rounded-lg flex items-center justify-center flex-shrink-0">
                          <FontAwesomeIcon icon={task.faIcon} className="text-slate-600 w-3.5 h-3.5" />
                        </div>
                        <div className="flex-1 min-w-0">
                          <div className="text-xs font-semibold text-slate-700 truncate">{task.title}</div>
                          <div className="text-xs mt-0.5 flex items-center gap-1 text-slate-500">
                            <span className={`w-1.5 h-1.5 rounded-full ${task.dot} flex-shrink-0`} />
                            {task.status}
                          </div>
                        </div>
                      </div>
                    ))}

                    {/* Progress */}
                    <div className="bg-slate-50 dark:bg-slate-700 rounded-xl p-2.5 mt-1">
                      <div className="flex justify-between text-xs text-slate-600 dark:text-slate-300 mb-1.5">
                        <span className="font-semibold">Bu haftaki progress</span>
                        <span className="text-primary-600 dark:text-primary-400 font-bold">72%</span>
                      </div>
                      <div className="h-1.5 bg-slate-200 dark:bg-slate-600 rounded-full overflow-hidden">
                        <motion.div
                          className="h-full bg-gradient-to-r from-primary-500 to-primary-700 rounded-full"
                          initial={{ width: 0 }}
                          whileInView={{ width: '72%' }}
                          viewport={{ once: true }}
                          transition={{ duration: 1.2, ease: 'easeOut', delay: 0.5 }}
                        />
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Floating badges */}
              <motion.div
                className="absolute -left-10 top-16 bg-white dark:bg-slate-800 rounded-2xl shadow-xl p-3 border border-slate-100 dark:border-slate-700 hidden sm:block"
                animate={{ y: [0, -10, 0] }}
                transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
              >
                <FontAwesomeIcon icon={faBullseye} className="text-primary-500 w-5 h-5 mb-1" />
                <div className="text-xs font-bold text-slate-700 dark:text-slate-200">Maqsad</div>
                <div className="text-xs text-slate-500 dark:text-slate-400">3/5 dars</div>
              </motion.div>

              <motion.div
                className="absolute -right-8 bottom-28 bg-white dark:bg-slate-800 rounded-2xl shadow-xl p-3 border border-slate-100 dark:border-slate-700 hidden sm:block"
                animate={{ y: [0, -10, 0] }}
                transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut', delay: 1.5 }}
              >
                <FontAwesomeIcon icon={faStar} className="text-accent-400 w-5 h-5 mb-1" />
                <div className="text-xs font-bold text-slate-700 dark:text-slate-200">Reytingda</div>
                <div className="text-xs text-primary-600 dark:text-primary-400 font-bold">#3 o'rin</div>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
