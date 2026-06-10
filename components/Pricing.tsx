'use client'

import { motion } from 'framer-motion'
import { CheckCircle } from 'lucide-react'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faBolt, faCrown, faWandMagicSparkles, faStar, faCircleCheck } from '@fortawesome/free-solid-svg-icons'
import type { IconDefinition } from '@fortawesome/fontawesome-svg-core'
import { FadeInUp, staggerContainer, fadeUpItem } from './AnimatedSection'

const plans: {
  faIcon: IconDefinition; name: string; price: string; period: string;
  desc: string; border: string; iconColor: string; iconBg: string;
  btnClass: string; features: string[]; missing: string[]; popular: boolean;
}[] = [
  {
    faIcon: faBolt,
    name: 'Starter', price: '890 000', period: 'oy',
    desc: "Dasturlash dunyosiga birinchi qadam",
    border: 'border-slate-200 dark:border-slate-700',
    iconColor: 'text-slate-600 dark:text-slate-400',
    iconBg: 'bg-slate-50 dark:bg-slate-800',
    btnClass: 'border-2 border-primary-600 text-primary-600 hover:bg-primary-600 hover:text-white dark:border-primary-500 dark:text-primary-400 dark:hover:bg-primary-600 dark:hover:text-white',
    features: ["Oyiga 8 ta dars", "Asosiy o'qituvchi", "Minar Space platformasi", "Uy vazifalari va materiallar", "Darslar video yozuvi", "Oylik progress hisoboti"],
    missing: ["Yordamchi o'qituvchi", "Yakka mashg'ulotlar", 'Sertifikat'],
    popular: false,
  },
  {
    faIcon: faCrown,
    name: 'Standard', price: '1 090 000', period: 'oy',
    desc: "Eng mashhur va tavsiya etilgan paket",
    border: 'border-primary-500 shadow-xl shadow-primary-100 dark:shadow-primary-950',
    iconColor: 'text-primary-600 dark:text-primary-400',
    iconBg: 'bg-primary-50 dark:bg-primary-950',
    btnClass: 'bg-primary-600 text-white hover:bg-primary-700',
    features: ["Oyiga 12 ta dars", "Asosiy o'qituvchi", "Yordamchi o'qituvchi", "Minar Space platformasi", "Uy vazifalari va materiallar", "Darslar video yozuvi", "Bepul Wi-Fi va ko'working", "Laptop beriladi", "Oylik progress hisoboti", "Kurs sertifikati"],
    missing: ["Yakka mashg'ulotlar"],
    popular: true,
  },
  {
    faIcon: faWandMagicSparkles,
    name: 'Premium', price: '1 590 000', period: 'oy',
    desc: "Tezroq natija va maksimal e'tibor",
    border: 'border-violet-200 dark:border-violet-800',
    iconColor: 'text-violet-600 dark:text-violet-400',
    iconBg: 'bg-violet-50 dark:bg-violet-950',
    btnClass: 'border-2 border-violet-600 text-violet-600 hover:bg-violet-600 hover:text-white dark:border-violet-500 dark:text-violet-400 dark:hover:bg-violet-600 dark:hover:text-white',
    features: ["Oyiga 16 ta dars", "Asosiy o'qituvchi", "Yordamchi o'qituvchi", "Minar Space platformasi", "Uy vazifalari", "Darslar video yozuvi", "Bepul Wi-Fi", "Laptop beriladi", "Oylik hisobot", "Sertifikat", "Oyda 2 yakka mashg'ulot", "Olimpiadaga tayyorlash"],
    missing: [],
    popular: false,
  },
]

const included = [
  'Barcha materiallar bepul',
  'Bekor qilish — istalgan vaqt',
  "1 hafta pul qaytarish kafolati",
  'Yakshanba aktivliklari',
]

export default function Pricing() {
  return (
    <section id="pricing" className="py-16 md:py-24 bg-slate-50 dark:bg-slate-800">
      <div className="max-w-7xl mx-auto px-4">
        <FadeInUp>
          <p className="section-badge">Narxlar</p>
          <h2 className="section-title text-slate-900 dark:text-white">
            Har bir oilaga <span className="gradient-text">mos paket</span>
          </h2>
          <p className="section-subtitle">
            Shaffof narxlar — yashirin to'lovlar yo'q.
          </p>
        </FadeInUp>

        <motion.div
          className="grid md:grid-cols-3 gap-5 md:gap-6 items-start mb-8"
          variants={staggerContainer}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.1 }}
        >
          {plans.map((plan) => (
            <motion.div
              key={plan.name}
              variants={fadeUpItem}
              whileHover={{ y: -6 }}
              className={`relative bg-white dark:bg-slate-900 rounded-2xl md:rounded-3xl border-2 ${plan.border} p-6 md:p-8 transition-shadow duration-300 hover:shadow-xl`}
            >
              {plan.popular && (
                <div className="absolute -top-3.5 left-1/2 -translate-x-1/2">
                  <span className="bg-gradient-to-r from-primary-600 to-primary-800 text-white text-xs font-bold rounded-full px-4 py-1.5 shadow-lg whitespace-nowrap flex items-center gap-1.5">
                    <FontAwesomeIcon icon={faStar} className="w-3 h-3" /> Eng mashhur
                  </span>
                </div>
              )}

              <div className={`w-12 h-12 md:w-14 md:h-14 ${plan.iconBg} rounded-2xl flex items-center justify-center mb-4`}>
                <FontAwesomeIcon icon={plan.faIcon} className={`${plan.iconColor} w-5 h-5 md:w-6 md:h-6`} />
              </div>

              <h3 className="text-xl md:text-2xl font-bold text-slate-900 dark:text-white mb-1 font-display">{plan.name}</h3>
              <p className="text-slate-500 dark:text-slate-400 text-xs md:text-sm mb-4">{plan.desc}</p>

              <div className="flex items-end gap-1 mb-6">
                <span className="text-2xl md:text-4xl font-extrabold text-slate-900 dark:text-white font-display">{plan.price}</span>
                <span className="text-slate-400 dark:text-slate-500 mb-0.5 text-sm">so'm/{plan.period}</span>
              </div>

              <motion.a
                href="#contact"
                className={`block w-full text-center font-semibold py-3 rounded-xl md:rounded-2xl transition-all duration-200 mb-6 text-sm md:text-base cursor-pointer ${plan.btnClass}`}
                whileTap={{ scale: 0.97 }}
              >
                Boshlash
              </motion.a>

              <ul className="space-y-2.5">
                {plan.features.map((f) => (
                  <li key={f} className="flex items-start gap-2 text-xs md:text-sm text-slate-700 dark:text-slate-300">
                    <CheckCircle size={14} className="text-emerald-500 flex-shrink-0 mt-0.5" />
                    {f}
                  </li>
                ))}
                {plan.missing.map((m) => (
                  <li key={m} className="flex items-start gap-2 text-xs md:text-sm text-slate-300 dark:text-slate-600 line-through">
                    <span className="w-3.5 flex-shrink-0 mt-0.5 text-slate-200 dark:text-slate-700">—</span>
                    {m}
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </motion.div>

        <FadeInUp delay={0.1}>
          <div className="bg-white dark:bg-slate-900 rounded-2xl md:rounded-3xl border border-slate-100 dark:border-slate-700 p-5 md:p-8">
            <h3 className="font-bold text-slate-900 dark:text-white text-base md:text-lg mb-4 text-center font-display">
              Barcha paketlarda mavjud
            </h3>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
              {included.map((item) => (
                <div key={item} className="text-xs md:text-sm text-slate-700 dark:text-slate-300 bg-slate-50 dark:bg-slate-800 rounded-xl px-3 py-2.5 text-center flex items-center justify-center gap-1.5">
                  <FontAwesomeIcon icon={faCircleCheck} className="text-emerald-500 w-3.5 h-3.5 flex-shrink-0" />
                  <span>{item}</span>
                </div>
              ))}
            </div>
          </div>
        </FadeInUp>

        <p className="text-center text-xs md:text-sm text-slate-400 dark:text-slate-500 mt-5">
          Yordam kerakmi?{' '}
          <a href="tel:+998781234567" className="text-primary-600 dark:text-primary-400 font-medium hover:underline">
            +998 78 123-45-67
          </a>
        </p>
      </div>
    </section>
  )
}
