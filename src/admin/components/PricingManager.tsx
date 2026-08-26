import { useContent, type PricingTier } from '../../context/ContentContext'

export default function PricingManager() {
  const { pricing, setPricing } = useContent()

  const update = (i: number, patch: Partial<PricingTier>) =>
    setPricing(pricing.map((p, idx) => (idx === i ? { ...p, ...patch } : p)))
  const remove = (i: number) => setPricing(pricing.filter((_, idx) => idx !== i))
  const add = () =>
    setPricing([...pricing, { name: 'New tier', price: 'R 0', unit: '/ session', features: [], featured: false }])

  return (
    <div>
      <div className="mb-6 flex items-center justify-between">
        <h2 className="font-display text-xl text-paper">Pricing tiers ({pricing.length})</h2>
        <button onClick={add} className="rounded-full px-4 py-2 font-mono text-xs uppercase text-ink" style={{ background: 'var(--color-secondary)' }}>
          + Add tier
        </button>
      </div>
      <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
        {pricing.map((p, i) => (
          <div key={i} className="rounded-xl border border-white/10 bg-graphite p-4">
            <div className="mb-2 grid grid-cols-3 gap-2">
              <input value={p.name} onChange={(e) => update(i, { name: e.target.value })} placeholder="Name" className="rounded border border-white/10 bg-ink px-2 py-1.5 text-sm text-paper" />
              <input value={p.price} onChange={(e) => update(i, { price: e.target.value })} placeholder="Price" className="rounded border border-white/10 bg-ink px-2 py-1.5 text-sm text-paper" />
              <input value={p.unit} onChange={(e) => update(i, { unit: e.target.value })} placeholder="Unit" className="rounded border border-white/10 bg-ink px-2 py-1.5 text-sm text-paper" />
            </div>
            <textarea
              value={p.features.join('\n')}
              onChange={(e) => update(i, { features: e.target.value.split('\n').map((f) => f.trim()).filter(Boolean) })}
              placeholder="One feature per line"
              rows={4}
              className="mb-2 w-full rounded border border-white/10 bg-ink px-2 py-1.5 text-xs text-paper"
            />
            <label className="mb-3 flex items-center gap-2 font-mono text-[11px] text-paper/60">
              <input type="checkbox" checked={!!p.featured} onChange={(e) => update(i, { featured: e.target.checked })} />
              Featured / "Most booked"
            </label>
            <button onClick={() => remove(i)} className="w-full rounded border border-red-500/30 py-1.5 text-xs text-red-400 hover:bg-red-500/10">Delete</button>
          </div>
        ))}
      </div>
    </div>
  )
}
