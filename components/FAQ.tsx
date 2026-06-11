'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ChevronDown } from 'lucide-react'
import { FadeInUp, staggerContainer, fadeUpItem } from './AnimatedSection'

const faqs = [
  {
    q: 'Kurslar necha yoshdan boshlanadi?',
    a: "Biz 7 yoshdan 17 yoshgacha bolalarni qabul qilamiz. Har yosh guruhi uchun alohida dastur: kichiklar uchun Scratch va kompyuter savodxonligi, kattalar uchun Python, Frontend va boshqalar.",
  },
  {
    q: 'Dars jadvali qanday?',
    a: "Darslar haftasiga 2–3 marta o'tkaziladi va maktab vaqtiga moslab tuziladi. Ertalabki va kechki guruhlar, shuningdek dam olish kunlari guruhlari ham mavjud.",
  },
  {
    q: 'Uyda kompyuter kerakmi?',
    a: "Boshlash uchun shart emas — barcha darslar markazimizdagi zamonaviy kompyuterlarda o'tadi. Uyda mashq qilish uchun kompyuter bo'lsa, albatta foydali bo'ladi.",
  },
  {
    q: "To'lov qanday amalga oshiriladi?",
    a: "To'lov oylik asosda qabul qilinadi. Naqd, karta yoki o'tkazma orqali to'lashingiz mumkin. Birinchi oy uchun amaldagi chegirmalar haqida operatorimiz batafsil ma'lumot beradi.",
  },
  {
    q: 'Kurs oxirida sertifikat beriladimi?',
    a: "Ha. Kursni muvaffaqiyatli tugatgan har bir o'quvchi Minar Academy sertifikatini oladi. Kattaroq bitiruvchilarga esa ish va freelance bo'yicha tavsiya beramiz.",
  },
]

export default function FAQ() {
  const [open, setOpen] = useState<number | null>(0)

  return (
    <section id="faq" className="py-20 md:py-28 bg-white">
      <div className="max-w-3xl mx-auto px-4">
        <FadeInUp className="text-center mb-12">
          <span className="section-badge">Savol-javob</span>
          <h2 className="section-title text-navy-900 mx-auto">
            Ko&apos;p so&apos;raladigan <span className="gradient-text">savollar</span>
          </h2>
          <p className="section-subtitle text-navy-600 mx-auto">
            Javob topa olmadingizmi? +998 90 123-45-67 raqamiga qo&apos;ng&apos;iroq qiling.
          </p>
        </FadeInUp>

        <motion.div
          className="space-y-3"
          variants={staggerContainer}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.1 }}
        >
          {faqs.map((faq, i) => {
            const isOpen = open === i
            return (
              <motion.div
                key={i}
                variants={fadeUpItem}
                className={`rounded-3xl border-2 overflow-hidden transition-colors duration-300 ${
                  isOpen ? 'border-primary-300 bg-primary-50/40' : 'border-slate-100 hover:border-primary-200'
                }`}
              >
                <button
                  className="w-full flex items-center justify-between gap-4 p-5 md:p-6 text-left"
                  onClick={() => setOpen(isOpen ? null : i)}
                  aria-expanded={isOpen}
                >
                  <span className="font-semibold text-navy-900 text-sm md:text-base leading-snug">
                    {faq.q}
                  </span>
                  <motion.span
                    animate={{ rotate: isOpen ? 180 : 0 }}
                    transition={{ duration: 0.25 }}
                    className="flex-shrink-0"
                  >
                    <ChevronDown size={20} className="text-primary-600" />
                  </motion.span>
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      key="content"
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.25, ease: 'easeInOut' }}
                      className="overflow-hidden"
                    >
                      <p className="px-5 md:px-6 pb-5 md:pb-6 text-navy-600 text-sm md:text-[15px] leading-relaxed">
                        {faq.a}
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            )
          })}
        </motion.div>
      </div>
    </section>
  )
}
