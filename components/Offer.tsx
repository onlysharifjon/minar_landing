'use client'

import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { ArrowRight, Sparkles } from 'lucide-react'
import { StarPattern } from './Brand'

type TimeLeft = { d: number; h: number; m: number; s: number }

const ZERO: TimeLeft = { d: 0, h: 0, m: 0, s: 0 }

function getDeadline(): number {
  // End of the current week — Sunday 23:59:59 local time
  const now = new Date()
  const end = new Date(now)
  const daysUntilSunday = (7 - now.getDay()) % 7
  end.setDate(now.getDate() + (daysUntilSunday === 0 ? 7 : daysUntilSunday))
  end.setHours(23, 59, 59, 999)
  return end.getTime()
}

export default function Offer() {
  const [timeLeft, setTimeLeft] = useState<TimeLeft>(ZERO)

  // Single effect, empty deps. The interval uses a functional state update so it
  // never closes over stale state and can't trigger a re-render loop. Cleared on unmount.
  useEffect(() => {
    const deadline = getDeadline()

    const tick = () =>
      setTimeLeft((prev) => {
        const diff = Math.max(0, deadline - Date.now())
        const next: TimeLeft = {
          d: Math.floor(diff / 86_400_000),
          h: Math.floor(diff / 3_600_000) % 24,
          m: Math.floor(diff / 60_000) % 60,
          s: Math.floor(diff / 1_000) % 60,
        }
        // avoid pointless re-renders once the clock has run out
        if (prev.d === next.d && prev.h === next.h && prev.m === next.m && prev.s === next.s) {
          return prev
        }
        return next
      })

    tick()
    const id = setInterval(tick, 1000)
    return () => clearInterval(id)
  }, [])

  const units: { value: number; label: string }[] = [
    { value: timeLeft.d, label: 'kun'    },
    { value: timeLeft.h, label: 'soat'   },
    { value: timeLeft.m, label: 'daqiqa' },
    { value: timeLeft.s, label: 'soniya' },
  ]

  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-primary-600 via-primary-500 to-primary-700 py-16 md:py-20">
      <StarPattern opacity={0.1} />
      <div className="absolute -top-16 right-1/4 w-80 h-80 rounded-full bg-white/10 blur-[100px]" />

      <div className="relative max-w-4xl mx-auto px-4 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <span className="inline-flex items-center gap-2 bg-white/15 border border-white/25 rounded-full px-4 py-1.5 text-xs font-bold uppercase tracking-widest text-white mb-5">
            <Sparkles size={14} /> Cheklangan taklif
          </span>

          <h2 className="text-3xl md:text-5xl font-bold text-white leading-tight mb-3">
            Birinchi oy uchun <span className="text-accent-300">30% chegirma</span>
            <br className="hidden sm:block" /> — faqat shu hafta!
          </h2>
          <p className="text-white/80 text-base md:text-lg mb-9 max-w-xl mx-auto">
            Bu hafta yozilgan har bir o&apos;quvchi birinchi oy to&apos;lovida 30% chegirmaga ega bo&apos;ladi.
          </p>

          {/* Countdown */}
          <div className="flex justify-center gap-3 md:gap-4 mb-10">
            {units.map((u) => (
              <div
                key={u.label}
                className="w-18 md:w-24 rounded-2xl bg-white/10 border border-white/20 backdrop-blur px-3 py-4 md:py-5"
                style={{ minWidth: 72 }}
              >
                <div className="text-3xl md:text-5xl font-bold text-white font-display tabular-nums">
                  {String(u.value).padStart(2, '0')}
                </div>
                <div className="text-[11px] md:text-xs text-white/70 uppercase tracking-wide mt-1">
                  {u.label}
                </div>
              </div>
            ))}
          </div>

          <motion.a
            href="#lead"
            className="inline-flex items-center justify-center gap-2 bg-white text-primary-700 font-bold px-8 py-4 rounded-2xl shadow-xl hover:shadow-2xl hover:bg-slate-50 active:scale-[.97] transition-all"
            whileHover={{ scale: 1.04 }}
            whileTap={{ scale: 0.97 }}
          >
            Chegirmadan foydalanib yozilish <ArrowRight size={18} />
          </motion.a>
        </motion.div>
      </div>
    </section>
  )
}
