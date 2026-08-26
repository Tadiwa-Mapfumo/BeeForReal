import { AnimatePresence, motion } from 'framer-motion'
import { colorPresets } from '../data/content'

interface Props {
  open: boolean
  onClose: () => void
  primary: string
  secondary: string
  setPrimary: (c: string) => void
  setSecondary: (c: string) => void
  applyPreset: (p: { primary: string; secondary: string }) => void
}

export default function ColorCustomizer({
  open,
  onClose,
  primary,
  secondary,
  setPrimary,
  setSecondary,
  applyPreset,
}: Props) {
  return (
    <AnimatePresence>
      {open && (
        <>
          <motion.div
            className="fixed inset-0 z-[70] bg-black/50"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
          />
          <motion.div
            role="dialog"
            aria-label="Color customizer"
            className="fixed right-4 top-1/2 z-[80] w-[300px] -translate-y-1/2 rounded-2xl border border-white/10 bg-graphite p-6 shadow-2xl"
            initial={{ opacity: 0, x: 40 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 40 }}
            transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
          >
            <div className="mb-4 flex items-center justify-between">
              <h3 className="font-display text-base text-paper">Studio Colors</h3>
              <button onClick={onClose} aria-label="Close" className="text-paper/50 hover:text-paper focus-ring">
                ✕
              </button>
            </div>

            <div className="mb-5 grid grid-cols-2 gap-3">
              <label className="flex flex-col gap-1.5">
                <span className="font-mono text-[10px] uppercase tracking-wider text-paper/50">Main</span>
                <input
                  type="color"
                  value={primary}
                  onChange={(e) => setPrimary(e.target.value)}
                  className="h-10 w-full cursor-pointer rounded-lg border border-white/10 bg-transparent"
                />
              </label>
              <label className="flex flex-col gap-1.5">
                <span className="font-mono text-[10px] uppercase tracking-wider text-paper/50">Secondary</span>
                <input
                  type="color"
                  value={secondary}
                  onChange={(e) => setSecondary(e.target.value)}
                  className="h-10 w-full cursor-pointer rounded-lg border border-white/10 bg-transparent"
                />
              </label>
            </div>

            <p className="mb-2 font-mono text-[10px] uppercase tracking-wider text-paper/50">Presets</p>
            <div className="grid grid-cols-2 gap-2">
              {colorPresets.map((p) => (
                <button
                  key={p.name}
                  onClick={() => applyPreset(p)}
                  className="flex items-center gap-2 rounded-lg border border-white/10 px-2.5 py-2 text-left transition hover:border-white/30 focus-ring"
                >
                  <span
                    className="h-4 w-4 shrink-0 rounded-full"
                    style={{ background: `linear-gradient(135deg, ${p.secondary}, ${p.primary})` }}
                  />
                  <span className="font-body text-[11px] text-paper/80">{p.name}</span>
                </button>
              ))}
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  )
}
