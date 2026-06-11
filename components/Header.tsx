'use client'

import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faBars, faXmark, faPhone } from '@fortawesome/free-solid-svg-icons'
import { Logo } from './Brand'

const PHONE_DISPLAY = '+998 90 123-45-67'
const PHONE_HREF    = 'tel:+998901234567'

const navLinks = [
  { label: 'Afzalliklar', href: '#benefits' },
  { label: 'Kurslar',     href: '#courses'  },
  { label: 'Sharhlar',    href: '#reviews'  },
  { label: 'Bosqichlar',  href: '#how'      },
  { label: 'FAQ',         href: '#faq'      },
]

export default function Header() {
  const [open, setOpen]         = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-white/95 backdrop-blur-md shadow-[0_4px_24px_rgba(10,14,26,.07)] py-3'
          : 'bg-transparent py-4'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 flex items-center justify-between">

        {/* Logo */}
        <a href="#top" aria-label="Minar Academy">
          <Logo light={!scrolled} />
        </a>

        {/* Desktop nav */}
        <nav className="hidden lg:flex items-center gap-7">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className={`text-sm font-medium transition-colors relative group ${
                scrolled ? 'text-navy-700 hover:text-primary-600' : 'text-white/85 hover:text-white'
              }`}
            >
              {link.label}
              <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-accent-500 group-hover:w-full transition-all duration-300 rounded-full" />
            </a>
          ))}
        </nav>

        {/* Right side (desktop) */}
        <div className="hidden md:flex items-center gap-4">
          <a
            href={PHONE_HREF}
            className={`flex items-center gap-2 text-sm font-semibold transition-colors ${
              scrolled ? 'text-navy-800 hover:text-primary-600' : 'text-white hover:text-accent-300'
            }`}
          >
            <FontAwesomeIcon icon={faPhone} className="w-3.5 h-3.5" />
            {PHONE_DISPLAY}
          </a>

          <motion.a
            href="#lead"
            className="btn-accent !px-5 !py-2.5 text-sm"
            whileHover={{ scale: 1.04 }}
            whileTap={{ scale: 0.97 }}
          >
            Yozilish
          </motion.a>
        </div>

        {/* Mobile right */}
        <div className="lg:hidden flex items-center gap-2">
          <a href="#lead" className="btn-accent !px-4 !py-2 text-sm">
            Yozilish
          </a>
          <button
            className={`p-2 rounded-xl transition ${
              scrolled ? 'text-navy-800 hover:bg-navy-900/5' : 'text-white hover:bg-white/10'
            }`}
            onClick={() => setOpen(!open)}
            aria-label="Menyu"
          >
            <FontAwesomeIcon icon={open ? faXmark : faBars} className="w-5 h-5" />
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      <AnimatePresence>
        {open && (
          <motion.div
            key="mobile-menu"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: 'easeInOut' }}
            className="lg:hidden overflow-hidden bg-white border-t border-slate-100 shadow-lg"
          >
            <div className="px-4 py-4 flex flex-col gap-1">
              {navLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  className="text-base font-medium text-navy-700 hover:text-primary-600 py-3 border-b border-slate-50"
                  onClick={() => setOpen(false)}
                >
                  {link.label}
                </a>
              ))}
              <a
                href={PHONE_HREF}
                className="flex items-center gap-2 text-base font-semibold text-navy-800 py-3"
                onClick={() => setOpen(false)}
              >
                <FontAwesomeIcon icon={faPhone} className="w-4 h-4 text-primary-600" />
                {PHONE_DISPLAY}
              </a>
              <a
                href="#lead"
                className="btn-accent text-center mt-2"
                onClick={() => setOpen(false)}
              >
                Bepul sinov darsiga yozilish
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}
