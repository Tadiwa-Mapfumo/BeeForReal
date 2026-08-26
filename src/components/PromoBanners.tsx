import { motion } from 'framer-motion'
import { useContent } from '../context/ContentContext'

const BANNERS = [
  { key: 'Wedding', label: 'Wedding Photography', copy: 'Full-day storytelling, from first look to last dance.' },
  { key: 'Portrait', label: 'Portrait Sessions', copy: 'Studio or on-location, one hour to a full gallery.' },
  { key: 'Corporate', label: 'Corporate Shoots', copy: 'Headshots, culture, and campaign-ready imagery.' },
  { key: 'Events', label: 'Events', copy: 'Conferences, launches, and everything in between.' },
  { key: 'Graduation', label: 'Graduation Photography', copy: 'Celebrate your achievement with polished, memorable portraits.' },
  { key: 'Family', label: 'Family Sessions', copy: 'Relaxed, candid-first sessions close to home.' },
]

export default function PromoBanners() {
  const { banners: bannerImages, siteSettings } = useContent()
  return (
    <section className="mx-auto max-w-7xl px-6 py-16">
      <div className="mb-12 max-w-lg">
        <p className="mb-3 font-mono text-xs uppercase tracking-[0.3em] text-[var(--color-secondary)]">{siteSettings.servicesEyebrow}</p>
        <h2 className="font-display text-3xl text-paper sm:text-4xl">{siteSettings.servicesTitle}</h2>
      </div>
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {BANNERS.map((b, i) => (
          <motion.a
            key={b.key}
            href="#services"
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.5, delay: (i % 3) * 0.08 }}
            className="group relative h-72 overflow-hidden rounded-2xl"
          >
            <img
              src={bannerImages[b.key]}
              alt={b.label}
              loading="lazy"
              className="h-full w-full object-cover transition duration-700 group-hover:scale-110"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/20 to-transparent transition group-hover:from-ink/95" />
            <div className="absolute inset-x-0 bottom-0 p-6">
              <h3 className="font-display text-xl text-paper">{b.label}</h3>
              <p className="mt-1 max-w-[85%] font-body text-sm text-paper/60 opacity-0 transition group-hover:opacity-100">
                {b.copy}
              </p>
              <span className="mt-3 inline-flex items-center gap-1 font-mono text-[11px] uppercase tracking-wider text-[var(--color-secondary)]">
                View services →
              </span>
            </div>
          </motion.a>
        ))}
      </div>
    </section>
  )
}
