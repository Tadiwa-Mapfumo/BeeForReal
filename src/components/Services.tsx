import { motion } from 'framer-motion'
import { useContent } from '../context/ContentContext'

export default function Services() {
  const { services, siteSettings } = useContent()
  return (
    <section id="services" className="mx-auto max-w-7xl px-6 py-16">
      <div className="mb-12 max-w-lg">
        <p className="mb-3 font-mono text-xs uppercase tracking-[0.3em] text-[var(--color-secondary)]">{siteSettings.servicesEyebrow}</p>
        <h2 className="font-display text-3xl text-paper sm:text-4xl">{siteSettings.servicesTitle}</h2>
      </div>
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {services.map((s, i) => (
          <motion.div
            key={s.name}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.5, delay: (i % 3) * 0.08 }}
            className="flex flex-col rounded-2xl border border-white/10 bg-graphite p-6 transition hover:border-[var(--color-secondary)]/50"
          >
            <span className="font-mono text-[10px] uppercase tracking-wider text-paper/40">{s.category}</span>
            <h3 className="mt-2 font-display text-xl text-paper">{s.name}</h3>
            <p className="mt-3 flex-1 font-body text-sm leading-relaxed text-paper/60">{s.description}</p>
            <div className="mt-5 flex items-center justify-between border-t border-white/10 pt-4">
              <div>
                <p className="font-display text-lg text-gradient">{s.price}</p>
                <p className="font-mono text-[10px] text-paper/40">{s.duration}</p>
              </div>
              <a
                href="#booking"
                className="rounded-full px-4 py-2 font-mono text-[11px] uppercase tracking-wider text-ink"
                style={{ background: 'var(--color-secondary)' }}
              >
                Book now
              </a>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  )
}
