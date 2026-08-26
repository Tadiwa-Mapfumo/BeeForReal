import { motion } from 'framer-motion'
import { useContent } from '../context/ContentContext'

export default function Pricing() {
  const { pricing: pricingTiers, siteSettings } = useContent()
  return (
    <section id="pricing" className="mx-auto max-w-7xl px-6 py-16">
      <div className="mb-12 max-w-lg">
        <p className="mb-3 font-mono text-xs uppercase tracking-[0.3em] text-[var(--color-secondary)]">{siteSettings.pricingEyebrow}</p>
        <h2 className="font-display text-3xl text-paper sm:text-4xl">{siteSettings.pricingTitle}</h2>
      </div>
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {pricingTiers.map((tier, i) => (
          <motion.div
            key={tier.name}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.5, delay: i * 0.08 }}
            className={`relative flex flex-col rounded-2xl border p-7 ${
              tier.featured ? 'border-[var(--color-secondary)] bg-graphite' : 'border-white/10 bg-graphite/50'
            }`}
          >
            {tier.featured && (
              <span
                className="absolute -top-3 left-7 rounded-full px-3 py-1 font-mono text-[10px] uppercase tracking-wider text-ink"
                style={{ background: 'var(--color-secondary)' }}
              >
                Most booked
              </span>
            )}
            <h3 className="font-display text-xl text-paper">{tier.name}</h3>
            <div className="mt-3 flex items-baseline gap-1">
              <span className="font-display text-3xl text-paper">{tier.price}</span>
              <span className="font-mono text-xs text-paper/40">{tier.unit}</span>
            </div>
            <ul className="mt-6 flex-1 space-y-2.5">
              {tier.features.map((f) => (
                <li key={f} className="flex items-start gap-2 font-body text-sm text-paper/65">
                  <span className="mt-1 h-1.5 w-1.5 shrink-0 rounded-full" style={{ background: 'var(--color-secondary)' }} />
                  {f}
                </li>
              ))}
            </ul>
            <a
              href="#booking"
              className={`mt-7 rounded-full py-2.5 text-center font-body text-sm font-medium transition ${
                tier.featured ? 'text-ink' : 'border border-white/20 text-paper hover:border-white/40'
              }`}
              style={tier.featured ? { background: 'var(--color-secondary)' } : {}}
            >
              Choose {tier.name}
            </a>
          </motion.div>
        ))}
      </div>
    </section>
  )
}
