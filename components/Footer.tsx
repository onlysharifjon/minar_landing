'use client'

import { motion } from 'framer-motion'
import { Phone, Mail, MapPin } from 'lucide-react'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faInstagram, faYoutube, faTelegram } from '@fortawesome/free-brands-svg-icons'
import { FadeInUp, staggerContainer, fadeUpItem } from './AnimatedSection'

const footerLinks = {
  Kurslar:   ['Dasturlash (Python)', 'Veb dasturlash', 'Grafik dizayn', 'Robototexnika', 'Suniy intellekt', 'Game Development'],
  Kompaniya: ["Biz haqimizda", "O'qituvchilar", 'Filiallar', 'Sertifikatlar', 'Blog', 'Karyera'],
  Yordam:    ["Ko'p so'raladigan savollar", "Narxlar", 'Maxfiylik siyosati', 'Foydalanish shartlari', "Bog'lanish"],
}

const branches = ["Yunusobod", "Chilonzor", "Mirzo Ulug'bek", "Uchtepa", "Sergeli"]

const socials = [
  { icon: faInstagram, label: 'Instagram', href: '#' },
  { icon: faYoutube,   label: 'YouTube',   href: '#' },
  { icon: faTelegram,  label: 'Telegram',  href: '#' },
]

export default function Footer() {
  return (
    <footer className="bg-slate-950 dark:bg-slate-950 text-white">
      <div className="max-w-7xl mx-auto px-4 py-10 md:py-16">
        <motion.div
          className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6 md:gap-10"
          variants={staggerContainer}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.1 }}
        >
          {/* Brand */}
          <motion.div variants={fadeUpItem} className="col-span-2 md:col-span-3 lg:col-span-2">
            <div className="flex items-center gap-2.5 mb-4">
              <div className="w-9 h-9 md:w-10 md:h-10 bg-primary-600 rounded-xl flex items-center justify-center shadow-sm">
                <span className="text-white font-bold text-base font-display">M</span>
              </div>
              <span className="font-bold text-lg md:text-xl text-white font-display">
                Minar <span className="text-primary-400">Academy</span>
              </span>
            </div>

            <p className="text-slate-400 text-xs md:text-sm leading-relaxed mb-5 max-w-xs">
              9–17 yoshli bolalar uchun professional IT ta'lim markazi.
            </p>

            <div className="space-y-2.5 mb-5">
              <a href="tel:+998781234567" className="flex items-center gap-2.5 text-xs md:text-sm text-slate-400 hover:text-white transition-colors">
                <div className="w-8 h-8 bg-white/10 rounded-lg flex items-center justify-center flex-shrink-0">
                  <Phone size={13} />
                </div>
                +998 (78) 123-45-67
              </a>
              <a href="mailto:info@minar.uz" className="flex items-center gap-2.5 text-xs md:text-sm text-slate-400 hover:text-white transition-colors">
                <div className="w-8 h-8 bg-white/10 rounded-lg flex items-center justify-center flex-shrink-0">
                  <Mail size={13} />
                </div>
                info@minar.uz
              </a>
              <div className="flex items-center gap-2.5 text-xs md:text-sm text-slate-400">
                <div className="w-8 h-8 bg-white/10 rounded-lg flex items-center justify-center flex-shrink-0">
                  <MapPin size={13} />
                </div>
                Toshkent, 5 ta filial
              </div>
            </div>

            <div className="flex gap-2.5">
              {socials.map(({ icon, label, href }) => (
                <motion.a
                  key={label}
                  href={href}
                  aria-label={label}
                  className="w-9 h-9 md:w-10 md:h-10 bg-white/10 hover:bg-primary-600 rounded-xl flex items-center justify-center transition-colors"
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <FontAwesomeIcon icon={icon} className="w-4 h-4" />
                </motion.a>
              ))}
            </div>
          </motion.div>

          {/* Link columns */}
          {Object.entries(footerLinks).map(([title, links]) => (
            <motion.div key={title} variants={fadeUpItem}>
              <h4 className="font-semibold text-white mb-3 md:mb-4 text-xs uppercase tracking-wider font-display">
                {title}
              </h4>
              <ul className="space-y-2">
                {links.map((link) => (
                  <li key={link}>
                    <a href="#" className="text-xs md:text-sm text-slate-400 hover:text-white transition-colors leading-relaxed">
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </motion.div>

        {/* Branches */}
        <FadeInUp delay={0.1} className="border-t border-white/10 mt-10 pt-8">
          <h4 className="text-xs font-semibold text-slate-500 uppercase tracking-widest mb-3 font-display">
            Filiallarimiz
          </h4>
          <div className="flex flex-wrap gap-2">
            {branches.map((b) => (
              <motion.a
                key={b}
                href="#locations"
                className="text-xs bg-white/5 hover:bg-white/10 border border-white/10 rounded-full px-3 py-1.5 text-slate-400 hover:text-white transition-colors flex items-center gap-1.5"
                whileHover={{ scale: 1.04 }}
              >
                <MapPin size={10} />{b}
              </motion.a>
            ))}
          </div>
        </FadeInUp>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-white/10">
        <div className="max-w-7xl mx-auto px-4 py-4 flex flex-col sm:flex-row items-center justify-between gap-2">
          <p className="text-xs text-slate-600">© 2025 Minar Academy. Barcha huquqlar himoyalangan.</p>
          <div className="flex items-center gap-3 text-xs text-slate-600">
            <a href="#" className="hover:text-slate-400 transition-colors">Maxfiylik siyosati</a>
            <span>·</span>
            <a href="#" className="hover:text-slate-400 transition-colors">Foydalanish shartlari</a>
          </div>
        </div>
      </div>
    </footer>
  )
}
