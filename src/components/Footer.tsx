import { useContent } from '../context/ContentContext'

export default function Footer() {
  const { siteSettings } = useContent()

  return (
    <footer className="border-t border-white/10 bg-black">
      <div className="mx-auto max-w-7xl px-6 py-16">
        <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-3">
          <div>
            <p className="font-display text-lg tracking-widest text-paper">
              {siteSettings.brandName}
            </p>
            <p className="mt-3 max-w-xs font-body text-sm text-paper/50">
              {siteSettings.footerDescription}
            </p>
          </div>

          <div>
            <p className="mb-4 font-mono text-[10px] uppercase tracking-wider text-paper/40">Newsletter</p>
            <form
              onSubmit={(e) => e.preventDefault()}
              className="flex overflow-hidden rounded-full border border-white/15"
            >
              <input
                type="email"
                required
                placeholder="you@email.com"
                className="w-full bg-transparent px-4 py-2 font-body text-sm text-paper placeholder:text-paper/40 focus-ring"
              />
              <button type="submit" className="px-4 font-mono text-[11px] uppercase text-[var(--color-secondary)]">
                Join
              </button>
            </form>
          </div>

          <div>
            <p className="mb-4 font-mono text-[10px] uppercase tracking-wider text-paper/40">Follow along</p>
            <div className="flex gap-3">
              {[
                ['Instagram', 'fa-brands fa-instagram', siteSettings.instagramUrl],
                ['Facebook', 'fa-brands fa-facebook-f', siteSettings.facebookUrl],
              ].map(([label, icon, href]) => (
                <a
                  key={label}
                  href={href}
                  aria-label={label}
                  target="_blank"
                  rel="noreferrer"
                  className="flex h-9 w-9 items-center justify-center rounded-full border border-white/15 font-mono text-[10px] text-paper/60 hover:border-white/40"
                >
                  <i className={icon} aria-hidden="true" />
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-3 border-t border-white/10 pt-6 text-center font-mono text-[11px] text-paper/30 sm:flex-row sm:justify-between">
          <span>© {new Date().getFullYear()} {siteSettings.footerCopyright}</span>
          <span>{siteSettings.footerLocation}</span>
        </div>
      </div>
    </footer>
  )
}
