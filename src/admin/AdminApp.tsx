import { useState, type FormEvent } from 'react'
import GalleryManager from './components/GalleryManager'
import TeamManager from './components/TeamManager'
import ServicesManager from './components/ServicesManager'
import PricingManager from './components/PricingManager'
import TestimonialsManager from './components/TestimonialsManager'
import BannersManager from './components/BannersManager'
import BookingsManager from './components/BookingsManager'
import ThemeManager from './components/ThemeManager'
import DataManager from './components/DataManager'
import SiteContentManager from './components/SiteContentManager'
import HeroManager from './components/HeroManager'

const TABS = [
  ['Bookings', BookingsManager],
  ['Gallery', GalleryManager],
  ['Team', TeamManager],
  ['Services', ServicesManager],
  ['Pricing', PricingManager],
  ['Testimonials', TestimonialsManager],
  ['Banners', BannersManager],
  ['Colors', ThemeManager],
  ['Page content', SiteContentManager],
  ['Hero images', HeroManager],
  ['Backup & data', DataManager],
] as const

const ADMIN_PASSWORD = 'forrealbee'
const ADMIN_AUTH_KEY = 'beeforreal-admin-authenticated'

export default function AdminApp() {
  const [authenticated, setAuthenticated] = useState(() => sessionStorage.getItem(ADMIN_AUTH_KEY) === 'true')

  if (!authenticated) {
    return <AdminLogin onSuccess={() => setAuthenticated(true)} />
  }

  return <AdminDashboard onLogout={() => setAuthenticated(false)} />
}

function AdminLogin({ onSuccess }: { onSuccess: () => void }) {
  const [password, setPassword] = useState('')
  const [error, setError] = useState(false)

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    if (password !== ADMIN_PASSWORD) {
      setError(true)
      return
    }
    sessionStorage.setItem(ADMIN_AUTH_KEY, 'true')
    onSuccess()
  }

  return (
    <div className="grain flex min-h-screen items-center justify-center bg-ink px-6 text-paper">
      <main className="w-full max-w-sm">
        <a href="/" className="mb-10 block text-center font-display text-xl tracking-widest">
          BEE<span className="text-gradient">FOR</span>REAL
        </a>
        <div className="rounded-xl border border-white/10 bg-black p-8">
          <p className="mb-2 font-mono text-[10px] uppercase tracking-[0.3em] text-[var(--color-secondary)]">Studio Admin</p>
          <h1 className="mb-6 font-display text-3xl text-paper">Sign in to continue.</h1>
          <form onSubmit={handleSubmit}>
            <label htmlFor="admin-password" className="mb-2 block font-mono text-xs uppercase tracking-wider text-paper/50">
              Password
            </label>
            <input
              id="admin-password"
              type="password"
              value={password}
              onChange={(event) => {
                setPassword(event.target.value)
                setError(false)
              }}
              autoComplete="current-password"
              autoFocus
              className="mb-2 w-full rounded-lg border border-white/15 bg-transparent px-4 py-3 font-body text-sm text-paper focus-ring"
            />
            <p className={`mb-4 min-h-5 font-mono text-xs text-[var(--color-primary)] ${error ? 'visible' : 'invisible'}`}>
              Incorrect password.
            </p>
            <button
              type="submit"
              className="w-full rounded-lg px-4 py-3 font-mono text-xs uppercase tracking-wider text-ink transition hover:brightness-110 focus-ring"
              style={{ background: 'var(--color-secondary)' }}
            >
              Enter dashboard
            </button>
          </form>
        </div>
      </main>
    </div>
  )
}

function AdminDashboard({ onLogout }: { onLogout: () => void }) {
  const [tab, setTab] = useState<(typeof TABS)[number][0]>('Bookings')
  const Active = TABS.find(([label]) => label === tab)![1]

  return (
    <div className="grain flex min-h-screen bg-ink text-paper">
      <aside className="hidden w-64 shrink-0 border-r border-white/10 bg-black p-6 md:block">
        <a href="/" className="mb-8 block font-display text-lg tracking-widest">
          BEE<span className="text-gradient">FOR</span>REAL
        </a>
        <p className="mb-4 font-mono text-[10px] uppercase tracking-wider text-paper/40">Studio Admin</p>
        <nav className="space-y-1">
          {TABS.map(([label]) => (
            <button
              key={label}
              onClick={() => setTab(label)}
              className={`block w-full rounded-lg px-3 py-2 text-left font-body text-sm transition ${
                tab === label ? 'text-ink' : 'text-paper/60 hover:bg-white/5'
              }`}
              style={tab === label ? { background: 'var(--color-secondary)' } : {}}
            >
              {label}
            </button>
          ))}
        </nav>
        <div className="mt-8 space-y-3">
          <a href="/" className="block font-mono text-[11px] text-paper/40 hover:text-paper/70">
            ← Back to site
          </a>
          <button onClick={onLogout} className="font-mono text-[11px] text-paper/40 hover:text-paper/70 focus-ring">
            Sign out
          </button>
        </div>
      </aside>

      <div className="flex-1">
        <header className="flex items-center justify-between border-b border-white/10 px-6 py-4 md:hidden">
          <a href="/" className="font-display text-base tracking-widest">BEEFORREAL</a>
          <div className="flex items-center gap-3">
            <select
              value={tab}
              onChange={(e) => setTab(e.target.value as typeof tab)}
              className="rounded border border-white/15 bg-ink px-2 py-1 font-mono text-xs uppercase text-paper/80"
            >
              {TABS.map(([label]) => (
                <option key={label} value={label}>{label}</option>
              ))}
            </select>
            <button onClick={onLogout} className="font-mono text-[11px] text-paper/40 hover:text-paper/70 focus-ring">
              Sign out
            </button>
          </div>
        </header>
        <main className="p-6 md:p-10">
          <Active />
        </main>
      </div>
    </div>
  )
}
