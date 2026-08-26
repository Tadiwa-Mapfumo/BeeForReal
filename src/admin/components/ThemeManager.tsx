import { useContent } from '../../context/ContentContext'
import { colorPresets } from '../../data/content'

export default function ThemeManager() {
  const { theme, setTheme } = useContent()

  return (
    <div className="max-w-md">
      <h2 className="mb-6 font-display text-xl text-paper">Studio colors</h2>
      <div className="mb-6 grid grid-cols-2 gap-4">
        <label className="flex flex-col gap-1.5">
          <span className="font-mono text-[10px] uppercase tracking-wider text-paper/50">Main</span>
          <input type="color" value={theme.primary} onChange={(e) => setTheme({ ...theme, primary: e.target.value })} className="h-12 w-full cursor-pointer rounded-lg border border-white/10" />
        </label>
        <label className="flex flex-col gap-1.5">
          <span className="font-mono text-[10px] uppercase tracking-wider text-paper/50">Secondary</span>
          <input type="color" value={theme.secondary} onChange={(e) => setTheme({ ...theme, secondary: e.target.value })} className="h-12 w-full cursor-pointer rounded-lg border border-white/10" />
        </label>
      </div>
      <p className="mb-2 font-mono text-[10px] uppercase tracking-wider text-paper/50">Presets</p>
      <div className="grid grid-cols-2 gap-2">
        {colorPresets.map((p) => (
          <button
            key={p.name}
            onClick={() => setTheme({ primary: p.primary, secondary: p.secondary })}
            className="flex items-center gap-2 rounded-lg border border-white/10 px-3 py-2 text-left hover:border-white/30"
          >
            <span className="h-4 w-4 rounded-full" style={{ background: `linear-gradient(135deg, ${p.secondary}, ${p.primary})` }} />
            <span className="font-body text-xs text-paper/80">{p.name}</span>
          </button>
        ))}
      </div>
      <p className="mt-6 font-body text-xs text-paper/40">
        This is the same customizer visitors see on the live site — changes here apply immediately
        and persist in this browser.
      </p>
    </div>
  )
}
