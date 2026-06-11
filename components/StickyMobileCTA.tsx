'use client'

import { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faPhone } from '@fortawesome/free-solid-svg-icons'

export default function StickyMobileCTA() {
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 500)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          key="sticky-cta"
          initial={{ y: 100, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: 100, opacity: 0 }}
          transition={{ type: 'spring', stiffness: 300, damping: 30 }}
          className="fixed bottom-0 left-0 right-0 z-40 md:hidden"
        >
          <div className="bg-white border-t border-slate-200 shadow-2xl px-4 py-3 flex items-center gap-3">
            <a
              href="tel:+998901234567"
              className="flex items-center justify-center gap-2 flex-1 border-2 border-primary-200 text-primary-600 font-semibold rounded-2xl py-3 text-sm hover:bg-primary-50 transition"
            >
              <FontAwesomeIcon icon={faPhone} className="w-3.5 h-3.5" />
              Qo&apos;ng&apos;iroq
            </a>
            <a
              href="#lead"
              className="flex-[2] btn-accent !py-3 text-sm"
            >
              Bepul sinov darsi
            </a>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
