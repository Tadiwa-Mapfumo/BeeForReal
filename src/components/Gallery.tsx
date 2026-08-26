import { useMemo, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import type { Category } from '../data/images'
import { useContent } from '../context/ContentContext'

const CATEGORIES: (Category | 'All')[] = [
  'All',
  'Wedding',
  'Portrait',
  'Landscape',
  'Commercial',
  'Events',
  'Fashion',
  'Drone',
  'Family',
]

export default function Gallery() {
  const { gallery, siteSettings } = useContent()
  const [filter, setFilter] = useState<(typeof CATEGORIES)[number]>('All')
  const [query, setQuery] = useState('')
  const [sort, setSort] = useState<'newest' | 'oldest'>('newest')
  const [active, setActive] = useState<number | null>(null)

  const filtered = useMemo(() => {
    let list = gallery.filter((g) => filter === 'All' || g.category === filter)
    if (query.trim()) {
      const q = query.toLowerCase()
      list = list.filter((g) => g.title.toLowerCase().includes(q) || g.location.toLowerCase().includes(q))
    }
    list = [...list].sort((a, b) => (sort === 'newest' ? b.date.localeCompare(a.date) : a.date.localeCompare(b.date)))
    return list
  }, [gallery, filter, query, sort])

  const openAt = (idx: number) => setActive(idx)
  const close = () => setActive(null)
  const step = (dir: 1 | -1) => {
    if (active === null) return
    setActive((active + dir + filtered.length) % filtered.length)
  }

  return (
    <section id="gallery" className="mx-auto max-w-7xl px-6 py-16">
      <div className="mb-10 flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
        <div>
          <p className="mb-3 font-mono text-xs uppercase tracking-[0.3em] text-[var(--color-secondary)]">{siteSettings.galleryEyebrow}</p>
          <h2 className="font-display text-3xl text-paper sm:text-4xl">{siteSettings.galleryTitle}</h2>
        </div>
        <div className="flex flex-col gap-3 sm:flex-row">
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search by title or location…"
            className="rounded-full border border-white/15 bg-transparent px-4 py-2 font-body text-sm text-paper placeholder:text-paper/40 focus-ring"
          />
          <select
            value={sort}
            onChange={(e) => setSort(e.target.value as 'newest' | 'oldest')}
            className="rounded-full border border-white/15 bg-ink px-4 py-2 font-mono text-xs uppercase tracking-wider text-paper/70 focus-ring"
          >
            <option value="newest">Newest first</option>
            <option value="oldest">Oldest first</option>
          </select>
        </div>
      </div>

      <div className="mb-10 flex flex-wrap gap-2">
        {CATEGORIES.map((c) => (
          <button
            key={c}
            onClick={() => setFilter(c)}
            className={`rounded-full border px-4 py-1.5 font-mono text-[11px] uppercase tracking-wider transition focus-ring ${
              filter === c ? 'border-transparent text-ink' : 'border-white/15 text-paper/60 hover:border-white/40'
            }`}
            style={filter === c ? { background: 'var(--color-secondary)' } : {}}
          >
            {c}
          </button>
        ))}
      </div>

      <div className="columns-3 gap-4 [&>*]:mb-4">
        {filtered.map((image, idx) => (
          <motion.button
            key={image.id}
            onClick={() => openAt(idx)}
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true, margin: '-40px' }}
            className="group relative block w-full overflow-hidden rounded-xl break-inside-avoid focus-ring"
          >
            <img src={image.src} alt={image.title} loading="lazy" className="w-full transition duration-500 group-hover:scale-105" />
            <div className="absolute inset-0 flex items-end bg-gradient-to-t from-ink/80 via-transparent to-transparent p-4 opacity-0 transition group-hover:opacity-100">
              <div className="text-left">
                <p className="font-display text-sm text-paper">{image.title}</p>
                <p className="font-mono text-[10px] uppercase tracking-wider text-paper/60">{image.category} · {image.location}</p>
              </div>
            </div>
          </motion.button>
        ))}
      </div>

      {filtered.length === 0 && (
        <p className="py-16 text-center font-body text-sm text-paper/50">No photos match that search yet — try another category.</p>
      )}

      <AnimatePresence>
        {active !== null && filtered[active] && (
          <motion.div
            className="fixed inset-0 z-[90] flex items-center justify-center bg-black/90 p-4"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={close}
          >
            <button onClick={close} aria-label="Close" className="absolute right-6 top-6 text-2xl text-paper/70 hover:text-paper focus-ring">
              ✕
            </button>
            <button
              onClick={(e) => {
                e.stopPropagation()
                step(-1)
              }}
              aria-label="Previous image"
              className="absolute left-4 text-3xl text-paper/60 hover:text-paper focus-ring"
            >
              ‹
            </button>
            <button
              onClick={(e) => {
                e.stopPropagation()
                step(1)
              }}
              aria-label="Next image"
              className="absolute right-4 text-3xl text-paper/60 hover:text-paper focus-ring"
            >
              ›
            </button>

            <motion.div
              key={active}
              initial={{ scale: 0.94, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.3 }}
              className="grid max-h-[85vh] max-w-5xl grid-cols-1 overflow-hidden rounded-xl bg-graphite lg:grid-cols-[2fr_1fr]"
              onClick={(e) => e.stopPropagation()}
            >
              <img src={filtered[active].src} alt={filtered[active].title} className="max-h-[85vh] w-full object-contain bg-black" />
              <div className="p-6">
                <h3 className="font-display text-xl text-paper">{filtered[active].title}</h3>
                <p className="mb-4 font-mono text-[11px] uppercase tracking-wider text-[var(--color-secondary)]">
                  {filtered[active].category}
                </p>
                <dl className="space-y-2 font-mono text-[12px] text-paper/60">
                  <div className="flex justify-between border-b border-white/5 pb-2">
                    <dt>Location</dt>
                    <dd>{filtered[active].location}</dd>
                  </div>
                  <div className="flex justify-between border-b border-white/5 pb-2">
                    <dt>Camera</dt>
                    <dd>{filtered[active].camera}</dd>
                  </div>
                  <div className="flex justify-between border-b border-white/5 pb-2">
                    <dt>Lens</dt>
                    <dd>{filtered[active].lens}</dd>
                  </div>
                  <div className="flex justify-between">
                    <dt>Date</dt>
                    <dd>{filtered[active].date}</dd>
                  </div>
                </dl>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  )
}
