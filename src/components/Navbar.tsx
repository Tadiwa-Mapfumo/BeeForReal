import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import type { Mode } from '../App'

const LINKS = [
  ['Home', '#home'],
  ['Gallery', '#gallery'],
  ['Services', '#services'],
  ['Team', '#team'],
  ['Pricing', '#pricing'],
  ['Booking', '#booking'],
  ['Contact', '#contact'],
]

interface Props {
  mode: Mode
  setMode: (m: Mode) => void
  onOpenCustomizer: () => void
}

export default function Navbar({ mode, setMode, onOpenCustomizer }: Props) {
  const [shrunk, setShrunk] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setShrunk(window.scrollY > 40)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <motion.header
      initial={{ y: -80 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
      className={`fixed top-0 z-40 w-full transition-all duration-500 ${
        shrunk ? 'py-2 bg-ink/70 backdrop-blur-xl border-b border-white/5' : 'py-5 bg-transparent'
      }`}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6">
        <a href="#home" className="font-display text-lg tracking-widest text-paper focus-ring">
          BEE<span className="text-gradient">FOR</span>REAL
        </a>

        <nav className="hidden items-center gap-7 lg:flex">
          {LINKS.map(([label, href]) => (
            <a
              key={href}
              href={href}
              className="font-body text-[13px] uppercase tracking-wider text-paper/70 transition hover:text-paper focus-ring"
            >
              {label}
            </a>
          ))}
        </nav>

        <div className="hidden items-center gap-3 lg:flex">
          <select
            value={mode}
            onChange={(e) => setMode(e.target.value as Mode)}
            aria-label="Experience mode"
            className="cursor-pointer rounded-full border border-white/15 bg-transparent px-3 py-1.5 font-mono text-[11px] uppercase tracking-wider text-paper/80 focus-ring"
          >
            <option className="bg-ink" value="standard">Standard Website</option>
            <option className="bg-ink" value="gallery">Gallery Experience</option>
          </select>
          <button
            onClick={onOpenCustomizer}
            aria-label="Open color customizer"
            className="h-8 w-8 rounded-full border border-white/15 focus-ring"
            style={{
              background: 'linear-gradient(135deg, var(--color-secondary), var(--color-primary))',
            }}
          />
          <a
            href="#booking"
            className="rounded-full px-5 py-2 font-body text-[13px] font-medium text-ink transition hover:opacity-90 focus-ring"
            style={{ background: 'var(--color-secondary)' }}
          >
            Book a Session
          </a>
        </div>

        <button
          className="lg:hidden text-paper focus-ring"
          onClick={() => setOpen((o) => !o)}
          aria-label="Toggle menu"
          aria-expanded={open}
        >
          <div className="space-y-1.5">
            <span className="block h-px w-6 bg-paper" />
            <span className="block h-px w-6 bg-paper" />
            <span className="block h-px w-4 bg-paper" />
          </div>
        </button>
      </div>

      {open && (
        <div className="mt-4 flex flex-col gap-4 border-t border-white/10 bg-ink/95 px-6 py-6 lg:hidden">
          {LINKS.map(([label, href]) => (
            <a key={href} href={href} onClick={() => setOpen(false)} className="font-body text-sm uppercase tracking-wider text-paper/80">
              {label}
            </a>
          ))}
          <select
            value={mode}
            onChange={(e) => setMode(e.target.value as Mode)}
            className="rounded-full border border-white/15 bg-transparent px-3 py-2 font-mono text-xs uppercase tracking-wider text-paper/80"
          >
            <option className="bg-ink" value="standard">Standard Website</option>
            <option className="bg-ink" value="gallery">Gallery Experience</option>
          </select>
          <button onClick={onOpenCustomizer} className="text-left font-body text-sm text-paper/80">Customize colors</button>
        </div>
      )}
    </motion.header>
  )
}
