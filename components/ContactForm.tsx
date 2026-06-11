'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { User, Phone, ChevronDown } from 'lucide-react'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faCircleCheck } from '@fortawesome/free-solid-svg-icons'
import { FadeInUp } from './AnimatedSection'
import { StarPattern } from './Brand'

const courseOptions = [
  'Scratch',
  'Python',
  'Frontend',
  'Grafik dizayn',
  'Robototexnika',
  'Kompyuter savodxonligi',
  "Bilmayman — yo'nalish tanlashga yordam kerak",
]

export default function ContactForm() {
  const [form, setForm]           = useState({ name: '', phone: '', course: '' })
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
    <section id="lead" className="relative overflow-hidden bg-navy-900 py-20 md:py-28">
      <StarPattern opacity={0.07} />
      <div className="absolute -top-20 -left-20 w-96 h-96 rounded-full bg-primary-600/20 blur-[120px]" />
      <div className="absolute -bottom-24 -right-16 w-80 h-80 rounded-full bg-accent-500/15 blur-[120px]" />

      <div className="relative max-w-5xl mx-auto px-4">
        <div className="grid lg:grid-cols-2 gap-10 lg:gap-14 items-center">

          {/* Left — copy */}
          <FadeInUp className="text-white">
            <span className="section-badge">Yozilish</span>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold leading-tight mb-5">
              Bepul sinov darsiga{' '}
              <span className="gradient-text">yoziling</span>
            </h2>
            <p className="text-white/70 text-base md:text-lg mb-8 leading-relaxed">
              Shaklni to&apos;ldiring — farzandingiz uchun mos yo&apos;nalishni birgalikda
              tanlaymiz va bepul sinov darsiga taklif qilamiz.
            </p>

            <ul className="space-y-3">
              {[
                '500+ bitiruvchi va 4 yillik tajriba',
                'Kichik guruhlar — 8 nafargacha',
                'Buxoro markazida, qulay joylashuv',
                'Hech qanday majburiyatsiz',
              ].map((item) => (
                <li key={item} className="flex items-center gap-3 text-white/85 text-sm md:text-base">
                  <FontAwesomeIcon icon={faCircleCheck} className="text-accent-400 w-5 h-5 flex-shrink-0" />
                  {item}
                </li>
              ))}
            </ul>
          </FadeInUp>

          {/* Right — form */}
          <motion.div
            className="bg-white rounded-4xl p-6 md:p-8 shadow-2xl"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          >
            <AnimatePresence mode="wait">
              {!submitted ? (
                <motion.div key="form" exit={{ opacity: 0, scale: 0.97 }}>
                  <h3 className="text-xl md:text-2xl font-bold text-navy-900 mb-1 font-display">
                    Ariza qoldirish
                  </h3>
                  <p className="text-navy-600 text-sm mb-6">
                    Bir daqiqada to&apos;ldiring — qolganini biz hal qilamiz.
                  </p>

                  <form onSubmit={handleSubmit} className="space-y-3.5">
                    {/* Ism */}
                    <div className="relative">
                      <User size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" />
                      <input
                        type="text" name="name" required
                        placeholder="Ism"
                        value={form.name} onChange={handleChange}
                        className="w-full border-2 border-slate-100 bg-slate-50 text-navy-900 focus:border-primary-400 focus:bg-white rounded-2xl pl-11 pr-4 py-3.5 text-sm outline-none transition placeholder:text-slate-400"
                      />
                    </div>

                    {/* Telefon */}
                    <div className="relative">
                      <Phone size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" />
                      <input
                        type="tel" name="phone" required
                        placeholder="Telefon raqam"
                        value={form.phone} onChange={handleChange}
                        className="w-full border-2 border-slate-100 bg-slate-50 text-navy-900 focus:border-primary-400 focus:bg-white rounded-2xl pl-11 pr-4 py-3.5 text-sm outline-none transition placeholder:text-slate-400"
                      />
                    </div>

                    {/* Kurs tanlash */}
                    <div className="relative">
                      <select
                        name="course" value={form.course} onChange={handleChange}
                        className="w-full border-2 border-slate-100 bg-slate-50 text-navy-900 focus:border-primary-400 focus:bg-white rounded-2xl px-4 py-3.5 text-sm outline-none transition appearance-none"
                      >
                        <option value="">Kurs tanlang</option>
                        {courseOptions.map((c) => <option key={c} value={c}>{c}</option>)}
                      </select>
                      <ChevronDown size={18} className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none" />
                    </div>

                    <button
                      type="submit" disabled={loading}
                      className="btn-accent w-full !py-4 text-base disabled:opacity-70"
                    >
                      {loading ? (
                        <span className="flex items-center gap-2">
                          <span className="w-4 h-4 border-2 border-navy-900/40 border-t-navy-900 rounded-full animate-spin" />
                          Yuborilmoqda...
                        </span>
                      ) : (
                        'Yozilish'
                      )}
                    </button>

                    {error && (
                      <p className="text-center text-xs text-red-500 bg-red-50 rounded-xl py-2.5 px-3">
                        Xatolik yuz berdi. Iltimos, qayta urinib ko&apos;ring yoki telefon orqali bog&apos;laning.
                      </p>
                    )}

                    <p className="text-center text-xs text-navy-600/70 flex items-center justify-center gap-1.5">
                      <FontAwesomeIcon icon={faCircleCheck} className="text-accent-500 w-3.5 h-3.5" />
                      Operatorlarimiz 15 daqiqada bog&apos;lanadi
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
                    className="bg-accent-50 rounded-full flex items-center justify-center mx-auto mb-5"
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ type: 'spring', stiffness: 200, delay: 0.1 }}
                    style={{ width: 72, height: 72 }}
                  >
                    <FontAwesomeIcon icon={faCircleCheck} className="text-accent-500 w-9 h-9" />
                  </motion.div>
                  <h3 className="text-xl md:text-2xl font-bold text-navy-900 mb-2 font-display">
                    Rahmat{form.name ? `, ${form.name}` : ''}!
                  </h3>
                  <p className="text-navy-600 text-sm mb-2">
                    Arizangiz qabul qilindi. Operatorlarimiz <strong>15 daqiqada</strong>{' '}
                    <span className="text-primary-600 font-semibold">{form.phone}</span> raqamiga bog&apos;lanadi.
                  </p>
                  {form.course && (
                    <div className="inline-flex items-center gap-2 bg-primary-50 rounded-full px-4 py-1.5 text-sm text-primary-700 font-medium mt-2">
                      {form.course}
                    </div>
                  )}
                  <div>
                    <button
                      className="mt-6 text-xs text-navy-600/70 hover:text-primary-600 transition"
                      onClick={() => { setSubmitted(false); setForm({ name: '', phone: '', course: '' }) }}
                    >
                      Yana bir ariza yuborish
                    </button>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
