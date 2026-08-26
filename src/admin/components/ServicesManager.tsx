import { useContent, type ServiceItem } from '../../context/ContentContext'

export default function ServicesManager() {
  const { services, setServices } = useContent()

  const update = (i: number, patch: Partial<ServiceItem>) =>
    setServices(services.map((s, idx) => (idx === i ? { ...s, ...patch } : s)))
  const remove = (i: number) => setServices(services.filter((_, idx) => idx !== i))
  const add = () =>
    setServices([...services, { name: 'New service', price: 'From R 0', duration: '', description: '', category: 'Portrait' }])

  return (
    <div>
      <div className="mb-6 flex items-center justify-between">
        <h2 className="font-display text-xl text-paper">Services ({services.length})</h2>
        <button onClick={add} className="rounded-full px-4 py-2 font-mono text-xs uppercase text-ink" style={{ background: 'var(--color-secondary)' }}>
          + Add service
        </button>
      </div>
      <div className="space-y-3">
        {services.map((s, i) => (
          <div key={i} className="grid grid-cols-1 gap-2 rounded-xl border border-white/10 bg-graphite p-4 md:grid-cols-6">
            <input value={s.name} onChange={(e) => update(i, { name: e.target.value })} placeholder="Name" className="rounded border border-white/10 bg-ink px-2 py-1.5 text-sm text-paper md:col-span-2" />
            <input value={s.price} onChange={(e) => update(i, { price: e.target.value })} placeholder="Price" className="rounded border border-white/10 bg-ink px-2 py-1.5 text-sm text-paper" />
            <input value={s.duration} onChange={(e) => update(i, { duration: e.target.value })} placeholder="Duration" className="rounded border border-white/10 bg-ink px-2 py-1.5 text-sm text-paper" />
            <input value={s.category} onChange={(e) => update(i, { category: e.target.value })} placeholder="Category" className="rounded border border-white/10 bg-ink px-2 py-1.5 text-sm text-paper" />
            <button onClick={() => remove(i)} className="rounded border border-red-500/30 text-xs text-red-400 hover:bg-red-500/10">Delete</button>
            <textarea
              value={s.description}
              onChange={(e) => update(i, { description: e.target.value })}
              placeholder="Description"
              rows={2}
              className="rounded border border-white/10 bg-ink px-2 py-1.5 text-xs text-paper md:col-span-6"
            />
          </div>
        ))}
      </div>
    </div>
  )
}
