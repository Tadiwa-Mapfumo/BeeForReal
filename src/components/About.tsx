import { motion } from 'framer-motion'
import { useContent } from '../context/ContentContext'
import { stats } from '../data/content'
import { img } from '../data/images'

export default function About() {
  const { siteSettings } = useContent()
  return (
    <section id="about" className="mx-auto max-w-7xl px-6 py-16">
      <div className="space-y-14">
        <motion.div
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.6, delay: 0.1 }}
        >
          <div className="max-w-3xl">
            <p className="mb-3 font-mono text-xs uppercase tracking-[0.3em] text-[var(--color-secondary)]">{siteSettings.aboutEyebrow}</p>
            <h2 className="font-display text-3xl text-paper sm:text-4xl">
              {siteSettings.aboutTitle}
            </h2>
            <p className="mt-5 font-body text-[15px] leading-relaxed text-paper/65">
              {siteSettings.aboutBody}
            </p>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.6 }}
          className="relative -mx-6 flex w-[calc(100%+3rem)] justify-center overflow-hidden"
        >
          <motion.img
            src={siteSettings.aboutImage || img('bfr-about', 1800, 700)}
            alt="Inside the BeeForReal studio"
            className="h-[clamp(240px,42vw,520px)] w-full object-cover"
            loading="lazy"
            initial={{ scale: 1.12 }}
            whileInView={{ scale: 1 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
          />
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.5 }}
        >
          <div className="max-w-3xl">
            <div className="mt-10 grid grid-cols-2 gap-6 sm:grid-cols-4">
              {stats.map((s) => (
                <div key={s.label}>
                  <p className="font-display text-3xl text-gradient">{s.value}</p>
                  <p className="mt-1 font-mono text-[10px] uppercase tracking-wider text-paper/50">{s.label}</p>
                </div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
