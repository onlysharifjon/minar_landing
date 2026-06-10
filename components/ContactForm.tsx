'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Phone, User, Send } from 'lucide-react'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faBookOpen, faCircleCheck } from '@fortawesome/free-solid-svg-icons'
import { staggerContainer, fadeUpItem } from './AnimatedSection'

const courseOptions = [
  "Dasturlash (Python)", "Veb dasturlash", "Grafik dizayn",
  "Robototexnika", "Suniy intellekt", "Game Development",
  "Bilmayman (yo'nalish testi kerak)",
]
const ages = ['9–11', '12–14', '15–17']

export default function ContactForm() {
  const [form, setForm]           = useState({ name: '', phone: '', course: '', age: '' })
  const [submitted, setSubmitted] = useState(false)
  const [loading, setLoading]     = useState(false)
  const [error, setError]         = useState(false)

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) =>
    setForm({ ...form, [e.target.name]: e.target.value })

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    setError(false)
    try {
      const res = await fetch('/api/contact', {
        method:  'POST',
        headers: { 'Content-Type': 'application/json' },
        body:    JSON.stringify(form),
      })
      if (!res.ok) throw new Error()
      setSubmitted(true)
    } catch {
      setError(true)
    } finally {
      setLoading(false)
    }
  }

  return (
    <section id="contact" className="py-16 md:py-24 bg-gradient-to-br from-primary-700 via-primary-800 to-primary-900 relative overflow-hidden">
      <div className="absolute top-0 right-0 w-64 h-64 md:w-96 md:h-96 bg-white/5 blob -z-0" />
      <div className="absolute bottom-0 left-0 w-56 h-56 md:w-80 md:h-80 bg-white/5 blob -z-0" style={{ animationDelay: '3s' }} />

      <div className="max-w-6xl mx-auto px-4 relative z-10">
        <div className="grid lg:grid-cols-2 gap-8 md:gap-14 items-center">

          {/* Left */}
          <motion.div
            className="text-white"
            variants={staggerContainer}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.1 }}
          >
            <motion.p variants={fadeUpItem} className="text-white/60 font-semibold mb-2 uppercase tracking-widest text-xs">
              Bog'lanish
            </motion.p>
            <motion.h2 variants={fadeUpItem} className="text-2xl sm:text-3xl md:text-5xl font-extrabold mb-5 leading-tight font-display">
              Bepul sinov darsiga{' '}
              <span className="text-accent-300">yoziling!</span>
            </motion.h2>
            <motion.p variants={fadeUpItem} className="text-white/80 text-sm md:text-lg mb-7 leading-relaxed">
              Shaklni to'ldiring — 30 daqiqa ichida siz bilan bog'lanamiz.
            </motion.p>

            <motion.div variants={staggerContainer} className="space-y-4">
              {[
                { step: '01', title: "Shaklni to'ldiring",  desc: "Ism, telefon va qiziqish yo'nalishini kiriting" },
                { step: '02', title: "Qo'ng'iroq qilamiz",  desc: "30 daqiqa ichida mutaxassisimiz siz bilan bog'lanadi" },
                { step: '03', title: 'Bepul darsga keling', desc: "Sinov darsi orqali o'qituvchi va muhitni ko'ring" },
              ].map(({ step, title, desc }) => (
                <motion.div key={step} variants={fadeUpItem} className="flex items-start gap-4">
                  <div className="w-10 h-10 bg-white/15 backdrop-blur rounded-xl flex items-center justify-center text-white font-bold text-sm flex-shrink-0 font-display">
                    {step}
                  </div>
                  <div>
                    <div className="font-semibold text-white text-sm md:text-base font-display">{title}</div>
                    <div className="text-white/60 text-xs md:text-sm">{desc}</div>
                  </div>
                </motion.div>
              ))}
            </motion.div>

            <motion.div variants={fadeUpItem} className="flex flex-wrap gap-2 mt-7">
              {['1200+ bitiruvchi', '5 ta filial', 'Bepul sinov darsi', 'Majburiyatsiz'].map((b) => (
                <span key={b} className="bg-white/10 border border-white/20 rounded-full px-3 py-1.5 text-xs text-white/90">
                  ✓ {b}
                </span>
              ))}
            </motion.div>
          </motion.div>

          {/* Right — form */}
          <motion.div
            className="bg-white dark:bg-slate-800 rounded-2xl md:rounded-3xl p-6 md:p-8 shadow-2xl"
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          >
            <AnimatePresence mode="wait">
              {!submitted ? (
                <motion.div key="form" initial={{ opacity: 1 }} exit={{ opacity: 0, scale: 0.95 }}>
                  <h3 className="text-xl md:text-2xl font-bold text-slate-900 dark:text-white mb-1 font-display">
                    Bepul darslarga yozilish
                  </h3>
                  <p className="text-slate-500 dark:text-slate-400 text-xs md:text-sm mb-6">
                    Barcha maydonlarni to'ldiring — 100% xavfsiz
                  </p>

                  <form onSubmit={handleSubmit} className="space-y-3.5">
                    <div className="relative">
                      <User size={15} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
                      <input
                        type="text" name="name" required
                        placeholder="Ota-ona yoki bola ismi"
                        value={form.name} onChange={handleChange}
                        className="w-full border-2 border-slate-100 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-900 dark:text-white focus:border-primary-400 rounded-2xl pl-10 pr-4 py-3.5 text-sm outline-none transition placeholder:text-slate-400"
                      />
                    </div>

                    <div className="relative">
                      <Phone size={15} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
                      <input
                        type="tel" name="phone" required
                        placeholder="+998 __ ___-__-__"
                        value={form.phone} onChange={handleChange}
                        className="w-full border-2 border-slate-100 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-900 dark:text-white focus:border-primary-400 rounded-2xl pl-10 pr-4 py-3.5 text-sm outline-none transition placeholder:text-slate-400"
                      />
                    </div>

                    <div className="relative">
                      <FontAwesomeIcon icon={faBookOpen} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400 w-4 h-4 pointer-events-none" />
                      <select
                        name="course" value={form.course} onChange={handleChange}
                        className="w-full border-2 border-slate-100 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-300 focus:border-primary-400 rounded-2xl pl-10 pr-4 py-3.5 text-sm outline-none transition appearance-none"
                      >
                        <option value="">Kurs yo'nalishini tanlang</option>
                        {courseOptions.map((c) => <option key={c} value={c}>{c}</option>)}
                      </select>
                    </div>

                    <div>
                      <p className="text-xs md:text-sm text-slate-600 dark:text-slate-400 mb-2 font-medium">
                        Bola yoshi guruhini tanlang:
                      </p>
                      <div className="grid grid-cols-3 gap-2">
                        {ages.map((age) => (
                          <label key={age} className="cursor-pointer">
                            <input type="radio" name="age" value={age} checked={form.age === age} onChange={handleChange} className="sr-only" />
                            <div className={`text-center py-3 rounded-xl border-2 text-xs md:text-sm font-semibold transition-all ${
                              form.age === age
                                ? 'border-primary-500 bg-primary-50 dark:bg-primary-950 text-primary-700 dark:text-primary-300'
                                : 'border-slate-100 dark:border-slate-700 text-slate-500 dark:text-slate-400 hover:border-primary-200 dark:hover:border-primary-800'
                            }`}>
                              {age}
                            </div>
                          </label>
                        ))}
                      </div>
                    </div>

                    <motion.button
                      type="submit" disabled={loading}
                      className="w-full bg-gradient-to-r from-primary-600 to-primary-800 text-white font-bold py-4 rounded-2xl flex items-center justify-center gap-2 hover:opacity-90 transition-all shadow-lg disabled:opacity-70 text-sm md:text-base"
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.97 }}
                    >
                      {loading ? (
                        <span className="flex items-center gap-2">
                          <span className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                          Yuborilmoqda...
                        </span>
                      ) : (
                        <>Bepul darsga yozilish <Send size={14} /></>
                      )}
                    </motion.button>

                    {error && (
                      <p className="text-center text-xs text-red-500 bg-red-50 dark:bg-red-950 rounded-xl py-2.5 px-3">
                        Xatolik yuz berdi. Iltimos, qayta urinib ko'ring yoki telefon orqali bog'laning.
                      </p>
                    )}

                    <p className="text-center text-xs text-slate-400 dark:text-slate-500">
                      Yuborib, siz{' '}
                      <span className="text-primary-600 dark:text-primary-400 cursor-pointer hover:underline">
                        maxfiylik siyosatiga
                      </span>{' '}
                      rozilik bildirasiz
                    </p>
                  </form>
                </motion.div>
              ) : (
                <motion.div
                  key="success"
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="py-8 text-center"
                >
                  <motion.div
                    className="w-18 h-18 bg-green-50 dark:bg-green-950 rounded-full flex items-center justify-center mx-auto mb-5"
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ type: 'spring', stiffness: 200, delay: 0.1 }}
                    style={{ width: 72, height: 72 }}
                  >
                    <FontAwesomeIcon icon={faCircleCheck} className="text-green-500 w-9 h-9" />
                  </motion.div>
                  <h3 className="text-xl md:text-2xl font-bold text-slate-900 dark:text-white mb-2 font-display">
                    Rahmat, {form.name}!
                  </h3>
                  <p className="text-slate-500 dark:text-slate-400 text-sm mb-5">
                    Arizangiz qabul qilindi. <strong>30 daqiqa</strong> ichida{' '}
                    <span className="text-primary-600 dark:text-primary-400 font-semibold">{form.phone}</span>{' '}
                    raqamiga qo'ng'iroq qilamiz.
                  </p>
                  <div className="bg-primary-50 dark:bg-primary-950 rounded-2xl p-4 text-sm text-primary-700 dark:text-primary-300 flex items-center justify-center gap-2">
                    <FontAwesomeIcon icon={faBookOpen} className="w-4 h-4" />
                    <strong>{form.course || "Yo'nalish testi"}</strong>
                  </div>
                  <button
                    className="mt-5 text-xs text-slate-400 hover:text-primary-600 dark:hover:text-primary-400 transition"
                    onClick={() => { setSubmitted(false); setForm({ name: '', phone: '', course: '', age: '' }) }}
                  >
                    Yana bir ariza yuborish
                  </button>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
