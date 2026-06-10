'use client'

import { motion } from 'framer-motion'
import { MapPin, Clock, Phone } from 'lucide-react'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faTrainSubway, faBus } from '@fortawesome/free-solid-svg-icons'
import type { IconDefinition } from '@fortawesome/fontawesome-svg-core'
import { FadeInUp, staggerContainer, fadeUpItem } from './AnimatedSection'

const locations: {
  name: string; address: string; landmark: string; hours: string;
  phone: string; accent: string; tag: string; tagBg: string;
  transportIcon: IconDefinition; transport: string; mapsUrl: string;
}[] = [
  { name: "Yunusobod filiali",      address: "Yunusobod tumani, Amir Temur ko'chasi, 108", landmark: "Yunusobod savdo markazi yaqinida",      hours: 'Du–Jum: 9:00–20:00, Shan: 10:00–18:00', phone: '+998 78 123-45-67', accent: 'border-primary-200 dark:border-primary-800 hover:border-primary-400 dark:hover:border-primary-600',    tag: 'Asosiy filial', tagBg: 'bg-primary-100 dark:bg-primary-950 text-primary-700 dark:text-primary-300',     transportIcon: faTrainSubway, transport: 'Yunusobod metro',       mapsUrl: 'https://maps.google.com/?q=Yunusobod+tumani+Amir+Temur+108+Toshkent' },
  { name: "Chilonzor filiali",      address: "Chilonzor tumani, Bunyodkor ko'chasi, 23",   landmark: "Chilonzor bozori yaqinida",             hours: 'Du–Shan: 9:00–21:00',                   phone: '+998 78 234-56-78', accent: 'border-violet-200 dark:border-violet-800 hover:border-violet-400 dark:hover:border-violet-600',     tag: 'Yangi',         tagBg: 'bg-violet-100 dark:bg-violet-950 text-violet-700 dark:text-violet-300',     transportIcon: faTrainSubway, transport: 'Chilonzor metro',       mapsUrl: 'https://maps.google.com/?q=Chilonzor+tumani+Bunyodkor+23+Toshkent' },
  { name: "Mirzo Ulug'bek filiali", address: "Mirzo Ulug'bek tumani, Shayxontohur ko'chasi, 45", landmark: "Mirzo Ulug'bek stadioni yaqinida", hours: 'Du–Jum: 10:00–20:00',                   phone: '+998 78 345-67-89', accent: 'border-emerald-200 dark:border-emerald-800 hover:border-emerald-400 dark:hover:border-emerald-600', tag: '',              tagBg: '',                                                                          transportIcon: faTrainSubway, transport: "Mirzo Ulug'bek metro", mapsUrl: "https://maps.google.com/?q=Mirzo+Ulugbek+tumani+Shayxontohur+45+Toshkent" },
  { name: "Uchtepa filiali",        address: "Uchtepa tumani, O'zbekiston ko'chasi, 78",   landmark: "O'zbekiston metro bekati yaqinida",     hours: 'Du–Shan: 9:00–21:00',                   phone: '+998 78 456-78-90', accent: 'border-accent-200 dark:border-amber-800 hover:border-accent-400 dark:hover:border-amber-600',     tag: '',              tagBg: '',                                                                          transportIcon: faTrainSubway, transport: "O'zbekiston metro",    mapsUrl: "https://maps.google.com/?q=Uchtepa+tumani+Uzbekiston+78+Toshkent" },
  { name: "Sergeli filiali",        address: "Sergeli tumani, Yangi Sergeli, 12-uy",       landmark: "Sergeli savdo majmuasi yonida",          hours: 'Du–Jum: 10:00–20:00',                   phone: '+998 78 567-89-01', accent: 'border-rose-200 dark:border-rose-800 hover:border-rose-400 dark:hover:border-rose-600',         tag: 'Tez orada',     tagBg: 'bg-rose-100 dark:bg-rose-950 text-rose-700 dark:text-rose-300',             transportIcon: faBus,         transport: 'Sergeli avtobus',       mapsUrl: "https://maps.google.com/?q=Sergeli+tumani+Yangi+Sergeli+12+Toshkent" },
]

export default function Locations() {
  return (
    <section id="locations" className="py-16 md:py-24 bg-slate-50 dark:bg-slate-800">
      <div className="max-w-7xl mx-auto px-4">
        <FadeInUp>
          <p className="section-badge">Filiallar</p>
          <h2 className="section-title text-slate-900 dark:text-white">
            Toshkentning <span className="gradient-text">5 ta nuqtasida</span>
          </h2>
          <p className="section-subtitle">
            Siz yashayotgan mahallaga yaqin filial toping.
          </p>
        </FadeInUp>

        <motion.div
          className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-5 mb-8"
          variants={staggerContainer}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.1 }}
        >
          {locations.map((loc) => (
            <motion.div
              key={loc.name}
              variants={fadeUpItem}
              whileHover={{ y: -5 }}
              className={`bg-white dark:bg-slate-900 rounded-2xl md:rounded-3xl p-5 md:p-6 border-2 ${loc.accent} transition-all duration-300 cursor-pointer shadow-sm`}
            >
              <div className="flex items-start justify-between mb-4">
                <div className="w-11 h-11 bg-primary-50 dark:bg-primary-950 rounded-2xl flex items-center justify-center">
                  <MapPin size={18} className="text-primary-600 dark:text-primary-400" />
                </div>
                {loc.tag && (
                  <span className={`text-xs font-semibold rounded-full px-2.5 py-1 ${loc.tagBg}`}>
                    {loc.tag}
                  </span>
                )}
              </div>

              <h3 className="font-bold text-slate-900 dark:text-white text-base md:text-lg mb-1.5 font-display">{loc.name}</h3>
              <p className="text-slate-600 dark:text-slate-300 text-xs md:text-sm mb-1">{loc.address}</p>
              <p className="text-slate-400 dark:text-slate-500 text-xs mb-4 italic">{loc.landmark}</p>

              <div className="space-y-2 text-xs text-slate-500 dark:text-slate-400 mb-4">
                <div className="flex items-center gap-2">
                  <Clock size={11} className="text-primary-400 dark:text-primary-500 flex-shrink-0" />
                  <span className="leading-snug">{loc.hours}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Phone size={11} className="text-primary-400 dark:text-primary-500 flex-shrink-0" />
                  <span>{loc.phone}</span>
                </div>
                <div className="flex items-center gap-2">
                  <FontAwesomeIcon icon={loc.transportIcon} className="text-primary-400 dark:text-primary-500 w-3 h-3 flex-shrink-0" />
                  <span>{loc.transport}</span>
                </div>
              </div>

              <motion.a
                href={loc.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full text-center text-primary-600 dark:text-primary-400 border border-primary-200 dark:border-primary-800 rounded-xl py-2.5 text-xs md:text-sm font-semibold hover:bg-primary-50 dark:hover:bg-primary-950 transition flex items-center justify-center gap-1.5"
                whileTap={{ scale: 0.97 }}
              >
                <MapPin size={11} />
                Yo'l ko'rsatish
              </motion.a>
            </motion.div>
          ))}
        </motion.div>

        {/* CTA */}
        <FadeInUp delay={0.1}>
          <div className="bg-gradient-to-br from-primary-600 to-primary-800 rounded-2xl md:rounded-3xl p-6 md:p-10 text-white flex flex-col md:flex-row items-center justify-between gap-5">
            <div className="text-center md:text-left">
              <h3 className="text-xl md:text-2xl font-bold mb-1.5 font-display">Qaysi filialda o'qisam ekan?</h3>
              <p className="text-white/80 text-sm md:text-base">Manzilizni yuboring, eng yaqin filialimizni tavsiya qilamiz!</p>
            </div>
            <motion.a
              href="#contact"
              className="bg-white text-primary-700 font-bold px-7 md:px-9 py-3.5 md:py-4 rounded-2xl hover:bg-slate-50 transition whitespace-nowrap shadow-lg text-sm md:text-base"
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.97 }}
            >
              Maslahat olish
            </motion.a>
          </div>
        </FadeInUp>
      </div>
    </section>
  )
}
