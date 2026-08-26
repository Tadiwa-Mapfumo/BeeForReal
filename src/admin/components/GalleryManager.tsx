import { useContent } from '../../context/ContentContext'
import type { GalleryImage, Category } from '../../data/images'

const CATEGORIES: Category[] = ['Wedding', 'Portrait', 'Landscape', 'Commercial', 'Events', 'Fashion', 'Drone', 'Family']

export default function GalleryManager() {
  const { gallery, setGallery } = useContent()

  const update = (id: string, patch: Partial<GalleryImage>) =>
    setGallery(gallery.map((g) => (g.id === id ? { ...g, ...patch } : g)))

  const remove = (id: string) => setGallery(gallery.filter((g) => g.id !== id))

  const add = () =>
    setGallery([
      {
        id: `img-${Date.now()}`,
        src: 'https://picsum.photos/seed/new-photo/900/1100',
        category: 'Portrait',
        title: 'New photo',
        location: '',
        camera: '',
        lens: '',
        date: new Date().toISOString().slice(0, 10),
      },
      ...gallery,
    ])

  return (
    <div>
      <div className="mb-6 flex items-center justify-between">
        <h2 className="font-display text-xl text-paper">Gallery ({gallery.length})</h2>
        <button onClick={add} className="rounded-full px-4 py-2 font-mono text-xs uppercase text-ink" style={{ background: 'var(--color-secondary)' }}>
          + Add photo
        </button>
      </div>
      <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3">
        {gallery.map((g) => (
          <div key={g.id} className="rounded-xl border border-white/10 bg-graphite p-4">
            <img src={g.src} alt="" className="mb-3 h-32 w-full rounded-lg object-cover" />
            <input
              value={g.src}
              onChange={(e) => update(g.id, { src: e.target.value })}
              placeholder="Image URL"
              className="mb-2 w-full rounded border border-white/10 bg-ink px-2 py-1.5 font-mono text-[11px] text-paper"
            />
            <input
              value={g.title}
              onChange={(e) => update(g.id, { title: e.target.value })}
              placeholder="Title"
              className="mb-2 w-full rounded border border-white/10 bg-ink px-2 py-1.5 text-sm text-paper"
            />
            <div className="mb-2 grid grid-cols-2 gap-2">
              <select
                value={g.category}
                onChange={(e) => update(g.id, { category: e.target.value as Category })}
                className="rounded border border-white/10 bg-ink px-2 py-1.5 text-xs text-paper/80"
              >
                {CATEGORIES.map((c) => (
                  <option key={c} value={c}>{c}</option>
                ))}
              </select>
              <input
                value={g.location}
                onChange={(e) => update(g.id, { location: e.target.value })}
                placeholder="Location"
                className="rounded border border-white/10 bg-ink px-2 py-1.5 text-xs text-paper"
              />
            </div>
            <div className="mb-3 grid grid-cols-2 gap-2">
              <input
                value={g.camera}
                onChange={(e) => update(g.id, { camera: e.target.value })}
                placeholder="Camera"
                className="rounded border border-white/10 bg-ink px-2 py-1.5 text-xs text-paper"
              />
              <input
                value={g.lens}
                onChange={(e) => update(g.id, { lens: e.target.value })}
                placeholder="Lens"
                className="rounded border border-white/10 bg-ink px-2 py-1.5 text-xs text-paper"
              />
            </div>
            <button onClick={() => remove(g.id)} className="w-full rounded border border-red-500/30 py-1.5 text-xs text-red-400 hover:bg-red-500/10">
              Delete
            </button>
          </div>
        ))}
      </div>
    </div>
  )
}
