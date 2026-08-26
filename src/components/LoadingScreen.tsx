import { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

const QUOTES = [
  'A photograph is the pause button on a moment that refused to stay.',
  'Light is the only material we never run out of.',
  'Every frame is a small act of remembering.',
]

interface Props {
  onDone: () => void
}

export default function LoadingScreen({ onDone }: Props) {
  const [progress, setProgress] = useState(0)
  const [quote] = useState(QUOTES[Math.floor(Math.random() * QUOTES.length)])
  const [leaving, setLeaving] = useState(false)

  useEffect(() => {
    const start = Date.now()
    const duration = 2200
    const tick = () => {
      const elapsed = Date.now() - start
      const pct = Math.min(100, Math.round((elapsed / duration) * 100))
      setProgress(pct)
      if (pct < 100) requestAnimationFrame(tick)
      else setTimeout(() => setLeaving(true), 250)
    }
    const raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
  }, [])

  useEffect(() => {
    if (leaving) {
      const t = setTimeout(onDone, 700)
      return () => clearTimeout(t)
    }
  }, [leaving, onDone])

  return (
    <AnimatePresence>
      {!leaving && (
        <motion.div
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-ink honeycomb-bg"
          exit={{ opacity: 0, transition: { duration: 0.6, ease: 'easeInOut' } }}
        >
          <div className="relative flex items-center justify-center">
            {/* 6-blade aperture, closing and opening like the honeycomb it echoes */}
            <svg width="140" height="140" viewBox="0 0 140 140" aria-hidden="true">
              {Array.from({ length: 6 }).map((_, i) => (
                <motion.polygon
                  key={i}
                  points="70,70 70,8 100,20"
                  fill="var(--color-secondary)"
                  opacity={0.9}
                  style={{ transformOrigin: '70px 70px' }}
                  initial={{ rotate: i * 60, scale: 0.3 }}
                  animate={{
                    rotate: i * 60 + 360,
                    scale: [0.3, 1, 0.7],
                  }}
                  transition={{
                    duration: 2.4,
                    repeat: Infinity,
                    ease: 'linear',
                    scale: { duration: 1.8, repeat: Infinity, ease: 'easeInOut' },
                  }}
                />
              ))}
              <circle cx="70" cy="70" r="14" fill="#0a0a0b" />
            </svg>
          </div>

          <motion.h1
            className="mt-8 font-display text-2xl tracking-[0.3em] text-paper"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
          >
            BEEFORREAL
          </motion.h1>

          <p className="mt-4 max-w-xs text-center font-body text-xs italic text-paper/50">
            {quote}
          </p>

          <div className="mt-8 h-px w-48 overflow-hidden bg-paper/10">
            <motion.div
              className="h-full bg-gradient-to-r from-[var(--color-secondary)] to-[var(--color-primary)]"
              style={{ width: `${progress}%` }}
            />
          </div>
          <span className="mt-2 font-mono text-[10px] tracking-widest text-paper/40">
            {progress.toString().padStart(3, '0')}%
          </span>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
