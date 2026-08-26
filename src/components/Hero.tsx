import { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useContent } from '../context/ContentContext'

export default function Hero() {
  const { hero: heroImages, siteSettings } = useContent()
  const [index, setIndex] = useState(0)

  useEffect(() => {
    const id = setInterval(() => setIndex((i) => (i + 1) % heroImages.length), 5000)
    return () => clearInterval(id)
  }, [heroImages.length])

  return (
    <section id="home" className="relative flex h-[100svh] items-center justify-center overflow-hidden">
      <AnimatePresence>
        <motion.img
          key={index}
          src={heroImages[index]}
          alt=""
          className="absolute inset-0 h-full w-full object-cover"
          initial={{ opacity: 0, scale: 1.08 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 1.4, ease: [0.16, 1, 0.3, 1] }}
        />
      </AnimatePresence>
      <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/50 to-ink/70" />
      <div className="absolute inset-0 honeycomb-bg opacity-30" />

      <div className="relative z-10 mx-auto max-w-4xl px-6 text-center">
        <motion.p
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="mb-5 font-mono text-xs uppercase tracking-[0.4em] text-[var(--color-secondary)]"
        >
          {siteSettings.heroEyebrow}
        </motion.p>
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.35, duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="font-display text-5xl leading-[1.05] text-paper sm:text-6xl md:text-7xl"
        >
          {siteSettings.heroTitle} <span className="text-gradient italic">{siteSettings.heroAccent}</span>
        </motion.h1>
        <motion.p
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.55 }}
          className="mx-auto mt-6 max-w-xl font-body text-base text-paper/70"
        >
          {siteSettings.heroDescription}
        </motion.p>
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.75 }}
          className="mt-9 flex flex-wrap items-center justify-center gap-4"
        >
          <a
            href="#booking"
            className="rounded-full px-7 py-3 font-body text-sm font-medium text-ink transition hover:scale-105"
            style={{ background: 'var(--color-secondary)' }}
          >
            {siteSettings.heroPrimaryCta}
          </a>
          <a
            href="#gallery"
            className="rounded-full border border-paper/30 px-7 py-3 font-body text-sm font-medium text-paper transition hover:border-paper/60"
          >
            {siteSettings.heroSecondaryCta}
          </a>
          <a
            href="#team"
            className="font-body text-sm text-paper/60 underline underline-offset-4 transition hover:text-paper"
          >
            Meet Our Team
          </a>
        </motion.div>
      </div>

      <div className="absolute bottom-8 left-1/2 z-10 -translate-x-1/2">
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
          className="h-9 w-5 rounded-full border border-paper/30"
        >
          <div className="mx-auto mt-1.5 h-1.5 w-1 rounded-full bg-paper/60" />
        </motion.div>
      </div>
    </section>
  )
}
