'use client'

import { motion } from 'framer-motion'
import { FolderKanban, Users, UserCheck, Award } from 'lucide-react'
import { FadeInUp, staggerContainer, fadeUpItem } from './AnimatedSection'

const benefits = [
  {
    icon: FolderKanban,
    title: 'Amaliy loyihalar portfoliosi',
    desc: "Har bola kurs davomida real loyihalar yaratadi va o'z portfoliosini to'playdi.",
  },
  {
    icon: Users,
    title: 'Kichik guruhlar (8 nafargacha)',
    desc: "Guruhda 8 nafargacha o'quvchi — har bir bolaga yetarli e'tibor va yondashuv.",
  },
  {
    icon: UserCheck,
    title: 'Tajribali mentorlar',
    desc: "Amaliyotchi dasturchilar va dizaynerlar bolalarni zamonaviy bilim bilan o'rgatadi.",
  },
  {
    icon: Award,
    title: 'Sertifikat va ish tavsiyasi',
    desc: "Kurs yakunida sertifikat, kattalar uchun esa ish va freelance tavsiyasi beriladi.",
  },
]

export default function Benefits() {
  return (
    <section id="benefits" className="py-20 md:py-28 bg-white">
      <div className="max-w-7xl mx-auto px-4">
        <FadeInUp className="text-center mb-14">
          <span className="section-badge">Nega aynan biz?</span>
          <h2 className="section-title text-navy-900 mx-auto">
            Ota-onalar Minar Academy&apos;ni{' '}
            <span className="gradient-text">tanlashining sabablari</span>
          </h2>
          <p className="section-subtitle text-navy-600 mx-auto">
            Biz bolalarni nafaqat dasturlashga, balki mustaqil fikrlash va ijodga o&apos;rgatamiz.
          </p>
        </FadeInUp>

        <motion.div
          className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5"
          variants={staggerContainer}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.15 }}
        >
          {benefits.map(({ icon: Icon, title, desc }) => (
            <motion.div
              key={title}
              variants={fadeUpItem}
              className="card-hover bg-white rounded-4xl p-7 border border-slate-100 shadow-[0_4px_20px_rgba(10,14,26,.04)] hover:border-primary-200"
            >
              <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-primary-500 to-accent-500 flex items-center justify-center mb-5 shadow-glow-blue">
                <Icon size={26} className="text-white" />
              </div>
              <h3 className="text-lg font-bold text-navy-900 mb-2 font-display">{title}</h3>
              <p className="text-navy-600 text-sm leading-relaxed">{desc}</p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
