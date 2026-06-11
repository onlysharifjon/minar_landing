'use client'

import { motion } from 'framer-motion'
import {
  Blocks, Code2, Globe, Palette, Bot, Laptop, ArrowRight, Clock, Cake,
} from 'lucide-react'
import { FadeInUp, staggerContainer, fadeUpItem } from './AnimatedSection'

const courses = [
  {
    icon: Blocks,
    title: 'Scratch',
    age: '7–10 yosh',
    duration: '4 oy',
    price: '350 000',
    desc: "Bloklar yordamida o'yin va animatsiyalar yaratib, dasturlash mantig'ini o'rganadi.",
    grad: 'from-orange-400 to-amber-500',
    tag: "Boshlang'ich",
  },
  {
    icon: Code2,
    title: 'Python',
    age: '11–17 yosh',
    duration: '8 oy',
    price: '490 000',
    desc: "Haqiqiy dasturlash tili: o'yinlar, botlar va dasturlar yozishni o'rganadi.",
    grad: 'from-primary-500 to-primary-700',
    tag: 'Eng mashhur',
  },
  {
    icon: Globe,
    title: 'Frontend',
    age: '12–17 yosh',
    duration: '9 oy',
    price: '520 000',
    desc: "HTML, CSS va JavaScript orqali zamonaviy veb-saytlar yaratadi.",
    grad: 'from-violet-500 to-fuchsia-600',
    tag: '',
  },
  {
    icon: Palette,
    title: 'Grafik dizayn',
    age: '10–17 yosh',
    duration: '6 oy',
    price: '420 000',
    desc: "Figma va Canva orqali logotip, banner va ijtimoiy tarmoq dizaynini o'rganadi.",
    grad: 'from-pink-500 to-rose-600',
    tag: '',
  },
  {
    icon: Bot,
    title: 'Robototexnika',
    age: '8–14 yosh',
    duration: '6 oy',
    price: '550 000',
    desc: "LEGO va Arduino bilan robotlar quradi va ularni dasturlashni o'rganadi.",
    grad: 'from-accent-500 to-emerald-600',
    tag: 'Bolalar sevimli',
  },
  {
    icon: Laptop,
    title: 'Kompyuter savodxonligi',
    age: '7–12 yosh',
    duration: '3 oy',
    price: '300 000',
    desc: "Kompyuter, internet va asosiy dasturlar bilan ishlashni xavfsiz o'rganadi.",
    grad: 'from-sky-500 to-cyan-600',
    tag: '',
  },
]

export default function Courses() {
  return (
    <section id="courses" className="py-20 md:py-28 bg-slate-50">
      <div className="max-w-7xl mx-auto px-4">
        <FadeInUp className="text-center mb-14">
          <span className="section-badge">Kurslar</span>
          <h2 className="section-title text-navy-900 mx-auto">
            Farzandingiz uchun{' '}
            <span className="gradient-text">to&apos;g&apos;ri yo&apos;nalish</span>
          </h2>
          <p className="section-subtitle text-navy-600 mx-auto">
            Har bir yosh va qiziqish uchun maxsus ishlab chiqilgan 6 ta yo&apos;nalish.
          </p>
        </FadeInUp>

        <motion.div
          className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5"
          variants={staggerContainer}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.08 }}
        >
          {courses.map((c) => {
            const Icon = c.icon
            return (
              <motion.div
                key={c.title}
                variants={fadeUpItem}
                className="card-hover group relative flex flex-col bg-white rounded-4xl p-6 border border-slate-100 shadow-[0_4px_20px_rgba(10,14,26,.04)] hover:border-primary-200"
              >
                {c.tag && (
                  <span className="absolute top-5 right-5 text-[11px] font-bold rounded-full px-3 py-1 bg-primary-50 text-primary-600">
                    {c.tag}
                  </span>
                )}

                <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${c.grad} flex items-center justify-center mb-5 shadow-md`}>
                  <Icon size={26} className="text-white" />
                </div>

                <h3 className="text-xl font-bold text-navy-900 mb-2 font-display">{c.title}</h3>

                <div className="flex flex-wrap items-center gap-3 mb-3">
                  <span className="flex items-center gap-1.5 text-xs text-navy-600">
                    <Cake size={13} className="text-accent-500" /> {c.age}
                  </span>
                  <span className="flex items-center gap-1.5 text-xs text-navy-600">
                    <Clock size={13} className="text-accent-500" /> {c.duration}
                  </span>
                </div>

                <p className="text-navy-600 text-sm leading-relaxed mb-5 flex-1">{c.desc}</p>

                <div className="flex items-end justify-between pt-4 border-t border-slate-100">
                  <div>
                    <div className="text-[11px] text-navy-600/70">oyiga</div>
                    <div className="text-lg font-bold text-navy-900 font-display">
                      {c.price} <span className="text-xs font-medium text-navy-600">so&apos;m</span>
                    </div>
                  </div>
                  <a
                    href="#lead"
                    className="flex items-center gap-1.5 text-sm font-semibold text-primary-600 group-hover:gap-2.5 transition-all"
                  >
                    Batafsil <ArrowRight size={15} />
                  </a>
                </div>
              </motion.div>
            )
          })}
        </motion.div>
      </div>
    </section>
  )
}
