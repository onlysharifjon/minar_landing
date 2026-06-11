'use client'

import { motion } from 'framer-motion'
import { ClipboardList, PlayCircle, Users, Rocket } from 'lucide-react'
import { FadeInUp, staggerContainer, fadeUpItem } from './AnimatedSection'

const steps = [
  {
    icon: ClipboardList,
    title: 'Ariza qoldiring',
    desc: "Quyidagi shakl orqali ariza yuboring — operatorlarimiz tez orada bog'lanadi.",
  },
  {
    icon: PlayCircle,
    title: 'Bepul sinov darsi',
    desc: "Farzandingiz mentor va muhit bilan tanishadi, yo'nalishni sinab ko'radi.",
  },
  {
    icon: Users,
    title: "Guruhga qo'shiling",
    desc: "Yoshga mos kichik guruhga qo'shilib, muntazam darslarni boshlaydi.",
  },
  {
    icon: Rocket,
    title: 'Loyihalar yarating',
    desc: "Real loyihalar ustida ishlab, portfolio to'playdi va sertifikat oladi.",
  },
]

export default function HowItWorks() {
  return (
    <section id="how" className="py-20 md:py-28 bg-slate-50">
      <div className="max-w-7xl mx-auto px-4">
        <FadeInUp className="text-center mb-14">
          <span className="section-badge">Qanday boshlanadi?</span>
          <h2 className="section-title text-navy-900 mx-auto">
            Atigi <span className="gradient-text">4 ta oddiy qadam</span>
          </h2>
          <p className="section-subtitle text-navy-600 mx-auto">
            Aridan birinchi loyihagacha — jarayon shaffof va oson.
          </p>
        </FadeInUp>

        <motion.div
          className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5"
          variants={staggerContainer}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.15 }}
        >
          {steps.map((s, i) => {
            const Icon = s.icon
            return (
              <motion.div
                key={s.title}
                variants={fadeUpItem}
                className="relative bg-white rounded-4xl p-7 border border-slate-100 shadow-[0_4px_20px_rgba(10,14,26,.04)]"
              >
                {/* Connector line (desktop) */}
                {i < steps.length - 1 && (
                  <span className="hidden lg:block absolute top-12 -right-3 w-6 h-0.5 bg-primary-200" />
                )}

                <div className="flex items-center justify-between mb-5">
                  <div className="w-14 h-14 rounded-2xl bg-primary-50 flex items-center justify-center">
                    <Icon size={26} className="text-primary-600" />
                  </div>
                  <span className="text-5xl font-bold text-slate-100 font-display leading-none">
                    {i + 1}
                  </span>
                </div>

                <h3 className="text-lg font-bold text-navy-900 mb-2 font-display">{s.title}</h3>
                <p className="text-navy-600 text-sm leading-relaxed">{s.desc}</p>
              </motion.div>
            )
          })}
        </motion.div>

        <FadeInUp delay={0.1} className="text-center mt-12">
          <motion.a
            href="#lead"
            className="btn-accent inline-flex"
            whileHover={{ scale: 1.04 }}
            whileTap={{ scale: 0.97 }}
          >
            Birinchi qadamni tashlash
          </motion.a>
        </FadeInUp>
      </div>
    </section>
  )
}
