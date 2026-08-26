import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useContent } from '../context/ContentContext'

export default function Testimonials() {
  const { testimonials, siteSettings } = useContent()
  const [i, setI] = useState(0)
  const t = testimonials[Math.min(i, testimonials.length - 1)]

  if (!t) return null

  return (
    <section className="mx-auto max-w-3xl px-6 py-16 text-center">
      <p className="mb-3 font-mono text-xs uppercase tracking-[0.3em] text-[var(--color-secondary)]">{siteSettings.testimonialsEyebrow}</p>
      <h2 className="mb-12 font-display text-3xl text-paper sm:text-4xl">{siteSettings.testimonialsTitle}</h2>

      <AnimatePresence mode="wait">
        <motion.div
          key={i}
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -12 }}
          transition={{ duration: 0.4 }}
        >
          <div className="mb-4 flex justify-center gap-1">
            {Array.from({ length: 5 }).map((_, idx) => (
              <span key={idx} style={{ color: idx < t.rating ? 'var(--color-secondary)' : 'rgba(255,255,255,0.15)' }}>★</span>
            ))}
          </div>
          <p className="font-display text-xl italic leading-relaxed text-paper/90 sm:text-2xl">“{t.quote}”</p>
          <div className="mt-6 flex items-center justify-center gap-3">
            <img src={t.photo} alt={t.name} className="h-10 w-10 rounded-full object-cover" />
            <span className="font-body text-sm text-paper/60">{t.name}</span>
          </div>
        </motion.div>
      </AnimatePresence>

      <div className="mt-8 flex justify-center gap-2">
        {testimonials.map((_, idx) => (
          <button
            key={idx}
            onClick={() => setI(idx)}
            aria-label={`Testimonial ${idx + 1}`}
            className="h-1.5 w-6 rounded-full transition focus-ring"
            style={{ background: idx === i ? 'var(--color-secondary)' : 'rgba(255,255,255,0.15)' }}
          />
        ))}
      </div>
    </section>
  )
}
