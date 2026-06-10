'use client'

import { motion } from 'framer-motion'
import { Star, Quote } from 'lucide-react'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faUser, faUserTie } from '@fortawesome/free-solid-svg-icons'
import type { IconDefinition } from '@fortawesome/fontawesome-svg-core'
import { FadeInUp, staggerContainer, fadeUpItem } from './AnimatedSection'

const testimonials: {
  name: string; role: string; faIcon: IconDefinition;
  stars: number; text: string; course: string; month: string;
  iconColor: string; iconBg: string;
}[] = [
  { name: 'Dilnoza Yusupova', role: "O'g'lining onasi, 13 yosh",  faIcon: faUser,    stars: 5, iconColor: 'text-pink-600 dark:text-pink-400',   iconBg: 'bg-pink-50 dark:bg-pink-950',   text: "O'g'lim Minar Academy dan keyin o'zining birinchi saytini yaratdi! O'qituvchilar juda professional.",                    course: 'Veb dasturlash', month: '3 oy' },
  { name: 'Behruz Xasanov',   role: 'Qizining otasi, 11 yosh',    faIcon: faUserTie, stars: 5, iconColor: 'text-primary-600 dark:text-primary-400', iconBg: 'bg-primary-50 dark:bg-primary-950', text: "Platforma orqali qizimning vazifalarini kuzatib boraman. Oylik hisobotlar juda foydali.",                               course: 'Grafik dizayn',  month: '5 oy' },
  { name: 'Mohira Karimova',  role: "O'g'lining onasi, 15 yosh",  faIcon: faUser,    stars: 5, iconColor: 'text-violet-600 dark:text-violet-400', iconBg: 'bg-violet-50 dark:bg-violet-950', text: "O'g'lim Python kursini tugatib, hozir freelance ishlayapti. 15 yoshida mustaqil pul topayapti!",                          course: 'Python',         month: '8 oy' },
  { name: 'Sardor Mirzayev',  role: 'Akasining otasi, 10 yosh',   faIcon: faUserTie, stars: 5, iconColor: 'text-emerald-600 dark:text-emerald-400', iconBg: 'bg-emerald-50 dark:bg-emerald-950', text: "Robototexnika kursi ajoyib! Farzandim har darsdan hayajon bilan qaytib keladi.",                                         course: 'Robototexnika',  month: '4 oy' },
  { name: 'Gulnora Tosheva',  role: 'Qizining onasi, 14 yosh',    faIcon: faUser,    stars: 5, iconColor: 'text-accent-600 dark:text-accent-400', iconBg: 'bg-accent-50 dark:bg-amber-950', text: "Ikki o'qituvchi tizimi juda zo'r! Asosiy dars tushunmagan narsalarni yordamchi yakka tushuntiradi.",                     course: 'Suniy intellekt',month: '6 oy' },
  { name: 'Alisher Nazarov',  role: "O'g'lining otasi, 12 yosh",  faIcon: faUserTie, stars: 5, iconColor: 'text-primary-600 dark:text-primary-400', iconBg: 'bg-primary-50 dark:bg-primary-950', text: "Minar Academy sifati boshqacha. Haqiqiy dasturchilar o'qitadi, bola real ko'nikmalar oladi.",                            course: 'Veb dasturlash', month: '7 oy' },
  { name: 'Nodira Usmonova',  role: 'Qizining onasi, 13 yosh',    faIcon: faUser,    stars: 5, iconColor: 'text-rose-600 dark:text-rose-400',    iconBg: 'bg-rose-50 dark:bg-rose-950',   text: "Qizim dizayn kursini tugatdi va hozir maktabdagi tadbirlar uchun plakatlar yasaydi!",                                     course: 'Grafik dizayn',  month: '6 oy' },
]

function StarRating({ count }: { count: number }) {
  return (
    <div className="flex gap-0.5">
      {Array.from({ length: count }).map((_, i) => (
        <Star key={i} size={12} className="text-accent-400 fill-accent-400" />
      ))}
    </div>
  )
}

export default function Testimonials() {
  return (
    <section className="py-16 md:py-24 bg-white dark:bg-slate-900 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4">
        <FadeInUp>
          <p className="section-badge">Sharhlar</p>
          <h2 className="section-title text-slate-900 dark:text-white">
            Ota-onalar nima <span className="gradient-text">deyishadi?</span>
          </h2>
          <p className="section-subtitle">200+ ota-onaning izohidan eng yaxshi taassurotlar</p>
        </FadeInUp>

        {/* Rating overview */}
        <FadeInUp delay={0.1} className="flex flex-col sm:flex-row items-center gap-6 justify-center mb-12">
          <div className="text-center">
            <div className="text-5xl md:text-6xl font-extrabold gradient-text font-display">4.9</div>
            <div className="flex justify-center mt-2"><StarRating count={5} /></div>
            <div className="text-slate-400 text-sm mt-1">200+ sharh</div>
          </div>
          <div className="hidden sm:block w-px h-20 bg-slate-200 dark:bg-slate-700" />
          <div className="grid grid-cols-5 gap-2">
            {[98, 95, 90, 85, 80].map((pct, i) => (
              <div key={i} className="flex flex-col items-center gap-1">
                <div className="text-xs text-slate-500 dark:text-slate-400">{5 - i}★</div>
                <div className="w-4 h-16 md:h-20 bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden flex flex-col justify-end">
                  <motion.div
                    className="bg-gradient-to-t from-accent-500 to-accent-300 rounded-full w-full"
                    initial={{ height: 0 }}
                    whileInView={{ height: `${pct}%` }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8, delay: i * 0.1, ease: 'easeOut' }}
                  />
                </div>
                <div className="text-xs text-slate-400">{pct}%</div>
              </div>
            ))}
          </div>
        </FadeInUp>

        {/* Masonry cards */}
        <motion.div
          className="columns-1 sm:columns-2 lg:columns-3 gap-4 md:gap-5 space-y-4 md:space-y-5"
          variants={staggerContainer}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.05 }}
        >
          {testimonials.map((t) => (
            <motion.div
              key={t.name}
              variants={fadeUpItem}
              whileHover={{ y: -4 }}
              className="break-inside-avoid bg-white dark:bg-slate-800 border border-slate-100 dark:border-slate-700 rounded-2xl md:rounded-3xl p-5 md:p-6 shadow-sm hover:border-primary-200 dark:hover:border-primary-800 transition-all duration-300"
            >
              <div className="flex items-start justify-between mb-3">
                <div className="flex items-center gap-3">
                  <div className={`w-10 h-10 md:w-12 md:h-12 ${t.iconBg} rounded-2xl flex items-center justify-center flex-shrink-0`}>
                    <FontAwesomeIcon icon={t.faIcon} className={`${t.iconColor} w-4 h-4 md:w-5 md:h-5`} />
                  </div>
                  <div>
                    <div className="font-bold text-slate-900 dark:text-white text-xs md:text-sm font-display">{t.name}</div>
                    <div className="text-slate-400 dark:text-slate-500 text-xs">{t.role}</div>
                  </div>
                </div>
                <Quote size={15} className="text-primary-200 dark:text-primary-800 flex-shrink-0" />
              </div>

              <StarRating count={t.stars} />

              <p className="text-slate-600 dark:text-slate-300 text-xs md:text-sm leading-relaxed mt-2.5 mb-3.5">
                "{t.text}"
              </p>

              <div className="flex items-center gap-2 pt-3 border-t border-slate-50 dark:border-slate-700">
                <span className="bg-primary-50 dark:bg-primary-950 text-primary-600 dark:text-primary-300 text-xs font-medium rounded-full px-2.5 py-1">{t.course}</span>
                <span className="text-slate-400 dark:text-slate-500 text-xs">{t.month} o'qidi</span>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
