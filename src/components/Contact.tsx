import { useState } from 'react'
import { motion } from 'framer-motion'
import { useContent } from '../context/ContentContext'

export default function Contact() {
  const { siteSettings } = useContent()
  const [sent, setSent] = useState(false)
  const mapUrl = siteSettings.contactMapUrl.includes('output=embed')
    ? siteSettings.contactMapUrl
    : `${siteSettings.contactMapUrl}${siteSettings.contactMapUrl.includes('?') ? '&' : '?'}output=embed`

  return (
    <section id="contact" className="mx-auto max-w-7xl px-6 py-16">
      <div className="mb-12 max-w-lg">
        <p className="mb-3 font-mono text-xs uppercase tracking-[0.3em] text-[var(--color-secondary)]">{siteSettings.contactEyebrow}</p>
        <h2 className="font-display text-3xl text-paper sm:text-4xl">{siteSettings.contactTitle}</h2>
      </div>

      <div className="grid grid-cols-1 gap-10 lg:grid-cols-2">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="space-y-6"
        >
          <div className="overflow-hidden rounded-2xl border border-white/10">
            <iframe
              title={`${siteSettings.brandName} studio location`}
              src={mapUrl}
              className="h-64 w-full grayscale invert-[0.9]"
              loading="lazy"
            />
          </div>
          <div className="grid grid-cols-2 gap-4 font-body text-sm text-paper/70">
            <div>
              <p className="font-mono text-[10px] uppercase tracking-wider text-paper/40">{siteSettings.category}</p>
              <p>{siteSettings.contactAddress}</p>
            </div>
            <div>
              <p className="font-mono text-[10px] uppercase tracking-wider text-paper/40">Hours</p>
              <p>{siteSettings.contactHours}</p>
            </div>
            <div>
              <p className="font-mono text-[10px] uppercase tracking-wider text-paper/40">Phone</p>
              <a href={`tel:${siteSettings.contactPhone}`} className="hover:text-paper">{siteSettings.contactPhone}</a>
            </div>
            <div>
              <p className="font-mono text-[10px] uppercase tracking-wider text-paper/40">Email</p>
              <a href={`mailto:${siteSettings.contactEmail}`} className="hover:text-paper">{siteSettings.contactEmail}</a>
            </div>
            <div>
              <p className="font-mono text-[10px] uppercase tracking-wider text-paper/40">Profile date</p>
              <p>{siteSettings.profileDate}</p>
            </div>
          </div>
          <div className="flex flex-wrap gap-3">
            <a
              href={siteSettings.contactWhatsappUrl}
              aria-label="WhatsApp"
              title="WhatsApp"
              className="flex h-10 w-10 items-center justify-center rounded-full text-ink"
              style={{ background: 'var(--color-secondary)' }}
            >
              <i className="fa-brands fa-whatsapp" aria-hidden="true" />
            </a>
            {[
              ['Instagram', 'fa-brands fa-instagram', siteSettings.instagramUrl],
              ['Facebook', 'fa-brands fa-facebook-f', siteSettings.facebookUrl],
            ].map(([label, icon, href]) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noreferrer"
                aria-label={label}
                title={label}
                className="flex h-10 w-10 items-center justify-center rounded-full border border-white/15 text-paper/60 hover:border-white/40"
              >
                <i className={icon} aria-hidden="true" />
              </a>
            ))}
          </div>
        </motion.div>

        <motion.form
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          onSubmit={(e) => {
            e.preventDefault()
            setSent(true)
          }}
          className="space-y-4 rounded-2xl border border-white/10 bg-graphite p-7"
        >
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <input required placeholder="Full name" className="rounded-lg border border-white/15 bg-transparent px-4 py-2.5 font-body text-sm text-paper placeholder:text-paper/40 focus-ring" />
            <input required type="email" placeholder="Email address" className="rounded-lg border border-white/15 bg-transparent px-4 py-2.5 font-body text-sm text-paper placeholder:text-paper/40 focus-ring" />
          </div>
          <select required defaultValue="" className="w-full rounded-lg border border-white/15 bg-ink px-4 py-2.5 font-body text-sm text-paper/80 focus-ring">
            <option value="" disabled>What are you booking?</option>
            <option>Wedding Photography</option>
            <option>Portrait Session</option>
            <option>Corporate Event</option>
            <option>Brand & Product</option>
            <option>Drone Photography</option>
            <option>Fashion Editorial</option>
            <option>Family Session</option>
          </select>
          <input type="date" className="w-full rounded-lg border border-white/15 bg-ink px-4 py-2.5 font-body text-sm text-paper/80 focus-ring" />
          <textarea rows={4} placeholder="Tell us about the day…" className="w-full rounded-lg border border-white/15 bg-transparent px-4 py-2.5 font-body text-sm text-paper placeholder:text-paper/40 focus-ring" />
          <button
            type="submit"
            className="w-full rounded-full py-3 font-body text-sm font-medium text-ink transition hover:opacity-90"
            style={{ background: 'var(--color-secondary)' }}
          >
            {sent ? 'Inquiry sent — we\u2019ll reply within 24 hours' : 'Send Inquiry'}
          </button>
          <p className="text-center font-mono text-[10px] text-paper/30">
            This form is a UI preview only — connect it to an email service (e.g. Resend) or your booking tool to go live.
          </p>
        </motion.form>
      </div>
    </section>
  )
}
