import { useContent, type Testimonial } from '../../context/ContentContext'

export default function TestimonialsManager() {
  const { testimonials, setTestimonials } = useContent()

  const update = (i: number, patch: Partial<Testimonial>) =>
    setTestimonials(testimonials.map((t, idx) => (idx === i ? { ...t, ...patch } : t)))
  const remove = (i: number) => setTestimonials(testimonials.filter((_, idx) => idx !== i))
  const add = () =>
    setTestimonials([...testimonials, { name: 'New client', photo: 'https://picsum.photos/seed/new-client/200/200', rating: 5, quote: '' }])

  return (
    <div>
      <div className="mb-6 flex items-center justify-between">
        <h2 className="font-display text-xl text-paper">Testimonials ({testimonials.length})</h2>
        <button onClick={add} className="rounded-full px-4 py-2 font-mono text-xs uppercase text-ink" style={{ background: 'var(--color-secondary)' }}>
          + Add testimonial
        </button>
      </div>
      <div className="space-y-3">
        {testimonials.map((t, i) => (
          <div key={i} className="rounded-xl border border-white/10 bg-graphite p-4">
            <div className="mb-2 grid grid-cols-1 gap-2 md:grid-cols-4">
              <input value={t.name} onChange={(e) => update(i, { name: e.target.value })} placeholder="Client name" className="rounded border border-white/10 bg-ink px-2 py-1.5 text-sm text-paper md:col-span-2" />
              <select value={t.rating} onChange={(e) => update(i, { rating: Number(e.target.value) })} className="rounded border border-white/10 bg-ink px-2 py-1.5 text-sm text-paper">
                {[5, 4, 3, 2, 1].map((r) => (
                  <option key={r} value={r}>{r} stars</option>
                ))}
              </select>
              <button onClick={() => remove(i)} className="rounded border border-red-500/30 text-xs text-red-400 hover:bg-red-500/10">Delete</button>
            </div>
            <textarea
              value={t.quote}
              onChange={(e) => update(i, { quote: e.target.value })}
              placeholder="Quote"
              rows={2}
              className="w-full rounded border border-white/10 bg-ink px-2 py-1.5 text-xs text-paper"
            />
          </div>
        ))}
      </div>
    </div>
  )
}
