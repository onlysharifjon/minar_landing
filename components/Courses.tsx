'use client'

import { motion } from 'framer-motion'
import { Code2, Palette, Bot, Globe, Cpu, Layers, ArrowRight, Clock, Users } from 'lucide-react'
import { FadeInUp, staggerContainer, fadeUpItem } from './AnimatedSection'

const courses = [
  {
    icon: Code2,
    color: 'text-primary-600 dark:text-primary-400',
    bg:    'bg-primary-50 dark:bg-primary-950',
    accent:'border-primary-200 dark:border-primary-800',
    featured: true,
    title: 'Dasturlash (Python)',
    age:   '10–17 yosh',
    duration: '8 oy',
    students: '340+',
    desc:  "Python tili orqali dasturlash asoslarini o'rganing. O'yinlar va veb-skriplar yarating.",
    topics: ["O'zgaruvchilar va funksiyalar", 'OOP asoslari', 'Mini loyihalar'],
    tag:   'Eng mashhur',
    tagBg: 'bg-primary-600 text-white',
  },
  {
    icon: Globe,
    color: 'text-violet-600 dark:text-violet-400',
    bg:    'bg-violet-50 dark:bg-violet-950',
    accent:'border-violet-200 dark:border-violet-800',
    featured: false,
    title: 'Veb dasturlash',
    age:   '12–17 yosh',
    duration: '10 oy',
    students: '280+',
    desc:  'HTML, CSS va JavaScript orqali zamonaviy veb-saytlar yarating.',
    topics: ['HTML & CSS', 'JavaScript', 'React asoslari'],
    tag:   '',
    tagBg: '',
  },
  {
    icon: Palette,
    color: 'text-pink-600 dark:text-pink-400',
    bg:    'bg-pink-50 dark:bg-pink-950',
    accent:'border-pink-200 dark:border-pink-800',
    featured: false,
    title: 'Grafik dizayn',
    age:   '9–17 yosh',
    duration: '6 oy',
    students: '190+',
    desc:  "Figma va Canva orqali logotip va banner yaratishni o'rganing.",
    topics: ['Figma asoslari', 'Rang nazariyasi', 'Brending'],
    tag:   '',
    tagBg: '',
  },
  {
    icon: Bot,
    color: 'text-emerald-600 dark:text-emerald-400',
    bg:    'bg-emerald-50 dark:bg-emerald-950',
    accent:'border-emerald-200 dark:border-emerald-800',
    featured: true,
    title: 'Robototexnika',
    age:   '9–14 yosh',
    duration: '6 oy',
    students: '210+',
    desc:  'LEGO Mindstorms va Arduino orqali robotlar quring va dasturlang.',
    topics: ['Sensorlar', 'Motor boshqaruvi', 'Loyiha mudofaasi'],
    tag:   "Bolalar sevimli",
    tagBg: 'bg-emerald-600 text-white',
  },
  {
    icon: Layers,
    color: 'text-orange-600 dark:text-orange-400',
    bg:    'bg-orange-50 dark:bg-orange-950',
    accent:'border-orange-200 dark:border-orange-800',
    featured: false,
    title: 'Game Development',
    age:   '10–17 yosh',
    duration: '9 oy',
    students: '150+',
    desc:  "Unity va Scratch orqali o'zingizning o'yinlaringizni yarating.",
    topics: ["Scratch (boshlang'ich)", 'Unity C#', "O'yin dizayni"],
    tag:   '',
    tagBg: '',
  },
  {
    icon: Cpu,
    color: 'text-indigo-600 dark:text-indigo-400',
    bg:    'bg-indigo-50 dark:bg-indigo-950',
    accent:'border-indigo-200 dark:border-indigo-800',
    featured: false,
    title: 'Suniy intellekt',
    age:   '14–17 yosh',
    duration: '8 oy',
    students: '120+',
    desc:  "Machine learning va AI asoslarini o'rganing. ChatGPT kabi texnologiyalar.",
    topics: ['ML asoslari', 'Neyron tarmoqlar', 'AI loyihalar'],
    tag:   'Yangi',
    tagBg: 'bg-accent-500 text-white',
  },
]

function WideCard({ course }: { course: typeof courses[0] }) {
  const Icon = course.icon
  return (
    <motion.div
      variants={fadeUpItem}
      whileHover={{ y: -5, boxShadow: '0 20px 40px rgba(29,78,216,.1)' }}
      className={`relative bg-white dark:bg-slate-800 rounded-3xl p-6 md:p-8 border-2 ${course.accent} transition-all duration-300 cursor-pointer group h-full`}
    >
      {course.tag && (
        <span className={`absolute top-5 right-5 text-xs font-bold rounded-full px-3 py-1 ${course.tagBg}`}>
          {course.tag}
        </span>
      )}

      <div className="flex items-start gap-5">
        <div className={`w-14 h-14 ${course.bg} rounded-2xl flex items-center justify-center flex-shrink-0`}>
          <Icon size={26} className={course.color} />
        </div>
        <div className="flex-1 min-w-0">
          <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-1 font-display">{course.title}</h3>
          <div className="flex flex-wrap items-center gap-2 mb-3">
            <span className="text-xs bg-slate-100 dark:bg-slate-700 text-slate-600 dark:text-slate-300 rounded-full px-2.5 py-1">{course.age}</span>
            <span className="flex items-center gap-1 text-xs text-slate-500 dark:text-slate-400">
              <Clock size={11} /> {course.duration}
            </span>
            <span className="flex items-center gap-1 text-xs text-slate-500 dark:text-slate-400">
              <Users size={11} /> {course.students}
            </span>
          </div>
          <p className="text-slate-500 dark:text-slate-400 text-sm leading-relaxed mb-4">{course.desc}</p>

          <div className="flex flex-wrap gap-2 mb-4">
            {course.topics.map((t) => (
              <span key={t} className="text-xs bg-slate-50 dark:bg-slate-700 border border-slate-200 dark:border-slate-600 text-slate-600 dark:text-slate-300 rounded-lg px-2.5 py-1">
                {t}
              </span>
            ))}
          </div>

          <button className={`flex items-center gap-1.5 text-sm font-semibold ${course.color} group-hover:gap-2.5 transition-all`}>
            Batafsil <ArrowRight size={14} />
          </button>
        </div>
      </div>
    </motion.div>
  )
}

function NarrowCard({ course }: { course: typeof courses[0] }) {
  const Icon = course.icon
  return (
    <motion.div
      variants={fadeUpItem}
      whileHover={{ y: -5, boxShadow: '0 20px 40px rgba(29,78,216,.1)' }}
      className={`relative bg-white dark:bg-slate-800 rounded-3xl p-5 md:p-6 border-2 ${course.accent} transition-all duration-300 cursor-pointer group h-full flex flex-col`}
    >
      {course.tag && (
        <span className={`absolute top-4 right-4 text-xs font-bold rounded-full px-2.5 py-1 ${course.tagBg}`}>
          {course.tag}
        </span>
      )}

      <div className={`w-12 h-12 ${course.bg} rounded-2xl flex items-center justify-center mb-4`}>
        <Icon size={22} className={course.color} />
      </div>

      <div className="flex flex-wrap items-center gap-2 mb-2">
        <span className="text-xs bg-slate-100 dark:bg-slate-700 text-slate-600 dark:text-slate-300 rounded-full px-2.5 py-0.5">{course.age}</span>
        <span className="flex items-center gap-1 text-xs text-slate-500 dark:text-slate-400">
          <Clock size={10} /> {course.duration}
        </span>
      </div>

      <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-2 font-display">{course.title}</h3>
      <p className="text-slate-500 dark:text-slate-400 text-sm leading-relaxed mb-4 flex-1">{course.desc}</p>

      <ul className="space-y-1.5 mb-4">
        {course.topics.map((t) => (
          <li key={t} className="flex items-center gap-2 text-xs text-slate-600 dark:text-slate-400">
            <span className={`w-1.5 h-1.5 rounded-full flex-shrink-0 ${course.bg} border ${course.accent}`} />
            {t}
          </li>
        ))}
      </ul>

      <button className={`flex items-center gap-1.5 text-sm font-semibold ${course.color} group-hover:gap-2.5 transition-all mt-auto`}>
        Batafsil <ArrowRight size={13} />
      </button>
    </motion.div>
  )
}

export default function Courses() {
  // Bento layout:
  // Row 1: Python (wide, 2col)  |  Grafik (narrow, 1col)
  // Row 2: Robototexnika (narrow,1col)  |  Veb (wide, 2col)  — wait, this won't work directly
  // Actually let me reorder so bento works with col-span:
  // [0] Python   col-span-2
  // [1] Grafik   col-span-1
  // [2] Veb      col-span-1
  // [3] Robotika col-span-2  (featured=true)
  // [4] Game Dev col-span-2
  // [5] AI       col-span-1
  // Row1: Python(2) + Grafik(1) = 3 ✓
  // Row2: Veb(1) + Robotika(2) = 3 ✓
  // Row3: GameDev(2) + AI(1) = 3 ✓

  // Reorder for bento
  const bento = [
    courses[0], // Python   → wide (col-span-2)
    courses[2], // Grafik   → narrow
    courses[1], // Veb      → narrow
    courses[3], // Robotika → wide (col-span-2)
    courses[4], // Game Dev → wide (col-span-2)
    courses[5], // AI       → narrow
  ]

  const spans = [2, 1, 1, 2, 2, 1]

  return (
    <section id="courses" className="py-16 md:py-24 bg-slate-50 dark:bg-slate-800">
      <div className="max-w-7xl mx-auto px-4">
        <FadeInUp>
          <p className="section-badge">Kurslar</p>
          <h2 className="section-title text-slate-900 dark:text-white">
            Qaysi yo'nalish sizga <span className="gradient-text">mos keladi?</span>
          </h2>
          <p className="section-subtitle">
            Har bir yosh va qiziqish uchun maxsus ishlab chiqilgan kurslar.
          </p>
        </FadeInUp>

        {/* Bento grid */}
        <motion.div
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-5"
          variants={staggerContainer}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.05 }}
        >
          {bento.map((course, i) => {
            const span = spans[i]
            const isWide = span === 2
            return (
              <div
                key={course.title}
                className={isWide ? 'sm:col-span-2 lg:col-span-2' : 'sm:col-span-1 lg:col-span-1'}
              >
                {isWide
                  ? <WideCard course={course} />
                  : <NarrowCard course={course} />
                }
              </div>
            )
          })}
        </motion.div>

        <FadeInUp delay={0.2} className="text-center mt-10">
          <motion.a
            href="#contact"
            className="btn-primary inline-flex"
            whileHover={{ scale: 1.04 }}
            whileTap={{ scale: 0.97 }}
          >
            Bepul yo'nalish testi olish
          </motion.a>
          <p className="text-sm text-slate-400 dark:text-slate-500 mt-3">
            Qaysi kurs mos kelishini 5 daqiqada aniqlaymiz
          </p>
        </FadeInUp>
      </div>
    </section>
  )
}
