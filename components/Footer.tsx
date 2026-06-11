'use client'

import { motion } from 'framer-motion'
import { Phone, MapPin, Clock } from 'lucide-react'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faInstagram, faTelegram } from '@fortawesome/free-brands-svg-icons'
import { Logo } from './Brand'

const navLinks = [
  { label: 'Afzalliklar', href: '#benefits' },
  { label: 'Kurslar',     href: '#courses'  },
  { label: 'Sharhlar',    href: '#reviews'  },
  { label: 'Bosqichlar',  href: '#how'      },
  { label: 'FAQ',         href: '#faq'      },
]

const socials = [
  { icon: faTelegram,  label: 'Telegram',  href: 'https://t.me/minaracademy' },
  { icon: faInstagram, label: 'Instagram', href: 'https://instagram.com/minaracademy' },
]

export default function Footer() {
  return (
    <footer className="bg-navy-950 text-white">
      <div className="max-w-7xl mx-auto px-4 py-14">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">

          {/* Brand */}
          <div className="lg:col-span-1">
            <Logo light size={40} />
            <p className="text-white/55 text-sm leading-relaxed mt-5 max-w-xs">
              Buxorodagi 7–17 yoshli bolalar uchun zamonaviy IT ta&apos;lim markazi.
            </p>
            <div className="flex gap-3 mt-6">
              {socials.map(({ icon, label, href }) => (
                <motion.a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  whileHover={{ y: -3 }}
                  className="w-10 h-10 rounded-xl bg-white/8 hover:bg-accent-500 hover:text-navy-900 flex items-center justify-center transition-colors"
                >
                  <FontAwesomeIcon icon={icon} className="w-4.5 h-4.5" />
                </motion.a>
              ))}
            </div>
          </div>

          {/* Nav */}
          <div>
            <h4 className="font-bold text-white mb-4 font-display">Bo&apos;limlar</h4>
            <ul className="space-y-2.5">
              {navLinks.map((l) => (
                <li key={l.href}>
                  <a href={l.href} className="text-white/55 hover:text-white text-sm transition-colors">
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-bold text-white mb-4 font-display">Bog&apos;lanish</h4>
            <ul className="space-y-3">
              <li className="flex items-start gap-3 text-sm text-white/55">
                <MapPin size={16} className="text-accent-400 mt-0.5 flex-shrink-0" />
                Buxoro shahri, Mustaqillik ko&apos;chasi, 12-uy
              </li>
              <li>
                <a href="tel:+998901234567" className="flex items-center gap-3 text-sm text-white/55 hover:text-white transition-colors">
                  <Phone size={16} className="text-accent-400 flex-shrink-0" />
                  +998 90 123-45-67
                </a>
              </li>
            </ul>
          </div>

          {/* Hours */}
          <div>
            <h4 className="font-bold text-white mb-4 font-display">Ish vaqti</h4>
            <ul className="space-y-3">
              <li className="flex items-start gap-3 text-sm text-white/55">
                <Clock size={16} className="text-accent-400 mt-0.5 flex-shrink-0" />
                <span>
                  Dushanba–Shanba: 9:00 – 19:00<br />
                  Yakshanba: 10:00 – 15:00
                </span>
              </li>
            </ul>
            <a href="#lead" className="btn-accent !px-5 !py-3 text-sm mt-5">
              Bepul yozilish
            </a>
          </div>
        </div>

        <div className="border-t border-white/10 mt-12 pt-6 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-white/45 text-xs">
            © {new Date().getFullYear()} Minar Academy. Barcha huquqlar himoyalangan.
          </p>
          <p className="text-white/45 text-xs">Buxoro, O&apos;zbekiston</p>
        </div>
      </div>
    </footer>
  )
}
