'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ChevronDown } from 'lucide-react'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faCommentDots } from '@fortawesome/free-solid-svg-icons'
import { FadeInUp, staggerContainer, fadeUpItem } from './AnimatedSection'

const faqs = [
  { q: "Kurs oyiga qancha turadi?",                     a: "Standard paket oyiga 1 090 000 so'm. Bunga 12 ta dars, Minar Space platformasi, yordamchi o'qituvchi, Wi-Fi va noutbuk ijarasi kiradi." },
  { q: "Bolam uyda noutbuki yo'q, kursga kela oladimi?",a: "Ha, albatta! Barcha filiallarda zamonaviy noutbuklar mavjud. Dars paytida bepul foydalanish mumkin." },
  { q: "Sinov darsi bormi?",                            a: "Ha! Birinchi dars mutlaqo bepul va majburiyatsiz. Bolangiz darsni ko'rib, o'qituvchi bilan tanishib, keyin qaror qiladi." },
  { q: "Qaysi yoshdan boshlash mumkin?",                a: "9 yoshdan 17 yoshgacha. Har yosh guruhining o'z dasturi mavjud. 9-11 yoshlilar uchun visual dasturlash (Scratch), 12+ uchun esa haqiqiy tillar." },
  { q: "Kurs qancha vaqt davom etadi?",                 a: "Yo'nalishga qarab 6 oydan 10 oygacha. Grafik dizayn 6 oy, veb dasturlash 10 oy. Har kurs real loyihalar bilan yakunlanadi." },
  { q: "Darslarni o'tkazib yuborilsa nima bo'ladi?",    a: "Har dars video yozib olinadi va platformaga yuklanadi. Yordamchi o'qituvchi o'tkazib yuborilgan mavzularni alohida tushuntiradi." },
  { q: "Kurs tugagach sertifikat beriladimi?",          a: "Ha! Standard va Premium paketlarda kurs muvaffaqiyatli tugatilgach sertifikat beriladi. CV ga qo'shish uchun yaroqli." },
  { q: "Kursdan keyin ish topishga yordam berasizlarmi?",a: "Ha! 16+ yoshdagi bitiruvchilarimizga freelance va ish topishda ko'maklashamiz. IT kompaniyalar bilan hamkorligimiz mavjud." },
  { q: "Yozgi ta'til davrida ham darslar bo'ladimi?",   a: "Ha! Minar Academy yil davomida ishlaydi. Yoz oylarida maxsus intensiv kurslar va hackathon musobaqalari ham o'tkaziladi." },
]

export default function FAQ() {
  const [open, setOpen] = useState<number | null>(0)

  return (
    <section id="faq" className="py-16 md:py-24 bg-white dark:bg-slate-900">
      <div className="max-w-4xl mx-auto px-4">
        <FadeInUp>
          <p className="section-badge">FAQ</p>
          <h2 className="section-title text-slate-900 dark:text-white">
            Ko'p so'raladigan <span className="gradient-text">savollar</span>
          </h2>
          <p className="section-subtitle">
            Javob topa olmadingizmi? +998 78 123-45-67 ga qo'ng'iroq qiling.
          </p>
        </FadeInUp>

        <motion.div
          className="space-y-2.5 md:space-y-3"
          variants={staggerContainer}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.1 }}
        >
          {faqs.map((faq, i) => (
            <motion.div
              key={i}
              variants={fadeUpItem}
              className={`border-2 rounded-2xl overflow-hidden transition-colors duration-300 ${
                open === i
                  ? 'border-primary-300 dark:border-primary-700'
                  : 'border-slate-100 dark:border-slate-700 hover:border-primary-200 dark:hover:border-primary-800'
              }`}
            >
              <button
                className="w-full flex items-center justify-between p-4 md:p-6 text-left bg-white dark:bg-slate-800 hover:bg-slate-50 dark:hover:bg-slate-750 transition-colors"
                onClick={() => setOpen(open === i ? null : i)}
              >
                <div className="flex items-center gap-3 md:gap-4">
                  <div className={`w-7 h-7 md:w-8 md:h-8 rounded-xl flex items-center justify-center flex-shrink-0 transition-colors ${
                    open === i
                      ? 'bg-primary-600 text-white'
                      : 'bg-slate-100 dark:bg-slate-700 text-slate-400 dark:text-slate-500'
                  }`}>
                    <span className="text-xs font-bold font-display">{i + 1}</span>
                  </div>
                  <span className="font-semibold text-slate-900 dark:text-white text-xs md:text-sm lg:text-base leading-snug">
                    {faq.q}
                  </span>
                </div>
                <motion.div
                  animate={{ rotate: open === i ? 180 : 0 }}
                  transition={{ duration: 0.25 }}
                  className="flex-shrink-0 ml-3"
                >
                  <ChevronDown size={17} className="text-primary-500 dark:text-primary-400" />
                </motion.div>
              </button>

              <AnimatePresence initial={false}>
                {open === i && (
                  <motion.div
                    key="content"
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.25, ease: 'easeInOut' }}
                    className="overflow-hidden"
                  >
                    <div className="px-4 md:px-6 pb-4 md:pb-6 bg-white dark:bg-slate-800">
                      <div className="text-slate-600 dark:text-slate-300 text-xs md:text-sm leading-relaxed border-l-2 border-primary-200 dark:border-primary-800 pl-3 md:pl-4 ml-10 md:ml-12">
                        {faq.a}
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ))}
        </motion.div>

        <FadeInUp delay={0.1} className="mt-10">
          <div className="bg-gradient-to-br from-primary-50 to-slate-50 dark:from-primary-950 dark:to-slate-800 rounded-2xl md:rounded-3xl p-5 md:p-8 flex flex-col sm:flex-row items-center gap-4 md:gap-6 border border-primary-100 dark:border-primary-900">
            <div className="w-14 h-14 md:w-16 md:h-16 bg-white dark:bg-slate-800 rounded-2xl flex items-center justify-center shadow-sm flex-shrink-0">
              <FontAwesomeIcon icon={faCommentDots} className="text-primary-600 dark:text-primary-400 w-6 h-6 md:w-7 md:h-7" />
            </div>
            <div className="text-center sm:text-left">
              <h3 className="font-bold text-slate-900 dark:text-white text-base md:text-lg mb-1 font-display">Boshqa savolingiz bormi?</h3>
              <p className="text-slate-600 dark:text-slate-400 text-xs md:text-sm">Mutaxassisimiz bilan gaplashing — bepul maslahat beramiz</p>
            </div>
            <motion.a
              href="#contact"
              className="btn-primary whitespace-nowrap sm:ml-auto text-sm"
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.97 }}
            >
              Savol berish
            </motion.a>
          </div>
        </FadeInUp>
      </div>
    </section>
  )
}
