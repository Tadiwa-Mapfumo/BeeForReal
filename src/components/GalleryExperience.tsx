import { useMemo, useRef, useState } from 'react'
import { motion, useScroll, useTransform, AnimatePresence } from 'framer-motion'
import { useContent } from '../context/ContentContext'

export default function GalleryExperience() {
  const { gallery } = useContent()
  const WALK = useMemo(() => gallery.slice(0, 16), [gallery])
  const containerRef = useRef<HTMLDivElement>(null)
  const [active, setActive] = useState<number | null>(null)
  const { scrollYProgress } = useScroll({ target: containerRef, offset: ['start start', 'end end'] })
  const corridorZ = useTransform(scrollYProgress, [0, 1], [0, -4000])

  return (
    <section id="gallery-experience" className="relative bg-black">
      <div className="sticky top-0 z-10 flex items-center justify-between px-6 py-5">
        <p className="font-mono text-[11px] uppercase tracking-[0.3em] text-paper/50">
          Walk through the exhibition — scroll to move
        </p>
        <p className="font-mono text-[11px] text-paper/30">Room 01 / Permanent Collection</p>
      </div>

      <div ref={containerRef} className="relative h-[520vh]" style={{ perspective: '1200px' }}>
        <div className="sticky top-0 h-screen overflow-hidden" style={{ transformStyle: 'preserve-3d' }}>
          {/* Ambient floor + ceiling glow */}
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-black via-transparent to-black" />
          <div className="pointer-events-none absolute inset-x-0 top-1/2 h-px bg-white/5" />

          <motion.div
            className="absolute left-1/2 top-1/2 h-0 w-0"
            style={{ z: corridorZ, transformStyle: 'preserve-3d' }}
          >
            {WALK.map((image, i) => {
              const depth = -i * 480
              const side = i % 2 === 0 ? -1 : 1
              return (
                <motion.button
                  key={image.id}
                  onClick={() => setActive(i)}
                  className="group absolute flex -translate-y-1/2 flex-col items-center focus-ring"
                  style={{
                    transform: `translate3d(${side * 340}px, 0, ${depth}px) rotateY(${-side * 28}deg)`,
                    transformStyle: 'preserve-3d',
                  }}
                >
                  <div className="hex-frame overflow-hidden rounded-sm border-4 border-[#1c1c1c] bg-black shadow-[0_30px_60px_rgba(0,0,0,0.6)]">
                    <img src={image.src} alt={image.title} loading="lazy" className="h-64 w-52 object-cover" />
                  </div>
                  <div className="mt-2 rounded bg-black/70 px-3 py-1 opacity-0 backdrop-blur transition group-hover:opacity-100">
                    <p className="font-mono text-[10px] uppercase tracking-wider text-paper/80">{image.title}</p>
                  </div>
                </motion.button>
              )
            })}
          </motion.div>

          <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
            <div className="h-2 w-2 rounded-full bg-[var(--color-secondary)] opacity-70" />
          </div>
        </div>
      </div>

      <AnimatePresence>
        {active !== null && (
          <motion.div
            className="fixed inset-0 z-[90] flex items-center justify-center bg-black/95 p-4"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setActive(null)}
          >
            <button
              onClick={() => setActive(null)}
              aria-label="Close"
              className="absolute right-6 top-6 text-2xl text-paper/70 hover:text-paper focus-ring"
            >
              ✕
            </button>
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              className="max-w-2xl"
              onClick={(e) => e.stopPropagation()}
            >
              <img src={WALK[active].src} alt={WALK[active].title} className="max-h-[75vh] w-full rounded-lg object-contain" />
              <div className="mt-4 flex items-center justify-between font-mono text-[11px] text-paper/50">
                <span>{WALK[active].title} — {WALK[active].location}</span>
                <span>{WALK[active].camera}, {WALK[active].lens}</span>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  )
}
