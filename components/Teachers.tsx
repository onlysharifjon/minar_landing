'use client'

import { motion } from 'framer-motion'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faLaptopCode, faServer, faPalette, faGamepad, faRobot, faMobileScreen, faBriefcase } from '@fortawesome/free-solid-svg-icons'
import type { IconDefinition } from '@fortawesome/fontawesome-svg-core'
import { FadeInUp, staggerContainer, fadeUpItem } from './AnimatedSection'

const teachers: {
  name: string; role: string; exp: string; company: string;
  courses: string[]; faIcon: IconDefinition; gradient: string; skills: string[];
}[] = [
  { name: 'Jahongir Toshmatov', role: 'Front-End dasturchi', exp: '6 yil',  company: 'Yandex, Uzum',    courses: ['Veb dasturlash', 'React'],   faIcon: faLaptopCode,   gradient: 'from-primary-500 to-violet-600',  skills: ['React', 'TypeScript', 'Next.js', 'CSS'] },
  { name: 'Nilufar Rashidova',  role: 'Back-End dasturchi', exp: '7 yil',  company: 'Click, Payme',     courses: ['Python', 'Django'],          faIcon: faServer,       gradient: 'from-emerald-500 to-teal-600',    skills: ['Python', 'Django', 'FastAPI', 'PostgreSQL'] },
  { name: 'Sherzod Xolmatov',   role: 'UX/UI dizayner',    exp: '5 yil',  company: 'Ucell, Beeline',   courses: ['Grafik dizayn', 'Figma'],    faIcon: faPalette,      gradient: 'from-pink-500 to-rose-600',       skills: ['Figma', 'Adobe XD', 'Illustrator', 'Brending'] },
  { name: 'Doniyor Yusupov',    role: 'Game Developer',    exp: '5 yil',  company: 'IT Park',           courses: ['Unity', 'Robototexnika'],    faIcon: faGamepad,      gradient: 'from-accent-400 to-orange-600',   skills: ['Unity', 'C#', 'Scratch', 'Arduino'] },
  { name: 'Lola Hamidova',      role: 'AI/ML mutaxassis',  exp: '4 yil',  company: 'EPAM Systems',     courses: ['Suniy intellekt', 'Python'], faIcon: faRobot,        gradient: 'from-violet-500 to-indigo-600',   skills: ['TensorFlow', 'PyTorch', 'Scikit-learn', 'LLM'] },
  { name: 'Bobur Azimov',       role: 'Mobile dasturchi',  exp: '5 yil',  company: 'MyTaxi, Kundalik', courses: ['Flutter', 'Veb dasturlash'], faIcon: faMobileScreen, gradient: 'from-cyan-500 to-primary-600',    skills: ['Flutter', 'Dart', 'Firebase', 'React Native'] },
]

export default function Teachers() {
  return (
    <section id="teachers" className="py-16 md:py-24 bg-white dark:bg-slate-900">
      <div className="max-w-7xl mx-auto px-4">
        <FadeInUp>
          <p className="section-badge">O'qituvchilar</p>
          <h2 className="section-title text-slate-900 dark:text-white">
            Real ishlab chiquvchilardan <span className="gradient-text">o'rganing</span>
          </h2>
          <p className="section-subtitle">
            Barcha o'qituvchilarimiz yirik IT kompaniyalarida kamida 4 yil ishlagan mutaxassislar.
          </p>
        </FadeInUp>

        <motion.div
          className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6"
          variants={staggerContainer}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.1 }}
        >
          {teachers.map((t) => (
            <motion.div
              key={t.name}
              variants={fadeUpItem}
              whileHover={{ y: -6 }}
              className="bg-white dark:bg-slate-800 rounded-2xl md:rounded-3xl border border-slate-100 dark:border-slate-700 overflow-hidden hover:border-primary-200 dark:hover:border-primary-700 transition-all duration-300 shadow-sm"
            >
              {/* Gradient header */}
              <div className={`bg-gradient-to-br ${t.gradient} p-5 md:p-6 flex items-center gap-3 md:gap-4`}>
                <div className="w-14 h-14 md:w-18 md:h-18 bg-white/20 backdrop-blur rounded-xl md:rounded-2xl flex items-center justify-center shadow-lg flex-shrink-0">
                  <FontAwesomeIcon icon={t.faIcon} className="text-white w-6 h-6 md:w-8 md:h-8" />
                </div>
                <div className="text-white min-w-0">
                  <div className="font-bold text-base md:text-lg leading-tight truncate font-display">{t.name}</div>
                  <div className="text-white/80 text-xs md:text-sm mt-0.5">{t.role}</div>
                </div>
              </div>

              <div className="p-4 md:p-6">
                <div className="flex flex-wrap items-center gap-2 mb-3">
                  <span className="bg-primary-50 dark:bg-primary-950 text-primary-700 dark:text-primary-300 text-xs font-semibold rounded-full px-2.5 py-1">{t.exp} tajriba</span>
                  <span className="bg-slate-100 dark:bg-slate-700 text-slate-600 dark:text-slate-300 text-xs rounded-full px-2.5 py-1 truncate max-w-[130px]">{t.company}</span>
                </div>

                <div className="mb-3">
                  <div className="text-xs text-slate-400 dark:text-slate-500 mb-1.5 font-medium uppercase tracking-wide">Kurslar</div>
                  <div className="flex flex-wrap gap-1.5">
                    {t.courses.map((c) => (
                      <span key={c} className="bg-primary-50 dark:bg-primary-950 text-primary-700 dark:text-primary-300 text-xs rounded-lg px-2 py-1 font-medium">{c}</span>
                    ))}
                  </div>
                </div>

                <div>
                  <div className="text-xs text-slate-400 dark:text-slate-500 mb-1.5 font-medium uppercase tracking-wide">Texnologiyalar</div>
                  <div className="flex flex-wrap gap-1.5">
                    {t.skills.map((s) => (
                      <span key={s} className="bg-slate-50 dark:bg-slate-700 border border-slate-200 dark:border-slate-600 text-slate-600 dark:text-slate-300 text-xs rounded-lg px-2 py-1">{s}</span>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>

        <FadeInUp delay={0.2} className="mt-10 text-center">
          <div className="inline-flex items-center gap-3 bg-primary-50 dark:bg-primary-950 rounded-2xl px-5 md:px-7 py-3.5 md:py-4 border border-primary-100 dark:border-primary-900">
            <FontAwesomeIcon icon={faBriefcase} className="text-primary-600 dark:text-primary-400 w-5 h-5 flex-shrink-0" />
            <span className="text-primary-800 dark:text-primary-300 font-medium text-sm md:text-base">
              Barcha o'qituvchilar hozirda faol ishlab chiquvchilar
            </span>
          </div>
        </FadeInUp>
      </div>
    </section>
  )
}
