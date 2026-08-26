import { useContent } from '../../context/ContentContext'

export default function BannersManager() {
  const { banners, setBanners } = useContent()

  const update = (key: string, url: string) => setBanners({ ...banners, [key]: url })

  return (
    <div>
      <h2 className="mb-6 font-display text-xl text-paper">Homepage banners</h2>
      <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3">
        {Object.entries(banners).map(([key, url]) => (
          <div key={key} className="rounded-xl border border-white/10 bg-graphite p-4">
            <img src={url} alt="" className="mb-3 h-32 w-full rounded-lg object-cover" />
            <p className="mb-2 font-mono text-[11px] uppercase tracking-wider text-paper/50">{key}</p>
            <input
              value={url}
              onChange={(e) => update(key, e.target.value)}
              className="w-full rounded border border-white/10 bg-ink px-2 py-1.5 font-mono text-[11px] text-paper"
            />
          </div>
        ))}
      </div>
    </div>
  )
}
