import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useContent } from '../context/ContentContext'

const EXTRAS = [
  'Extra hour of coverage',
  'Second photographer',
  '48-hour rush edit',
  'Printed album',
  'Drone add-on',
]

const STEPS = ['Type', 'Date & time', 'Package', 'Details', 'Review']

function toICS(summary: string, date: string, time: string) {
  const start = new Date(`${date}T${time || '10:00'}:00`)
  const end = new Date(start.getTime() + 60 * 60 * 1000)
  const fmt = (d: Date) => d.toISOString().replace(/[-:]/g, '').split('.')[0] + 'Z'
  const ics = [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'BEGIN:VEVENT',
    `DTSTART:${fmt(start)}`,
    `DTEND:${fmt(end)}`,
    `SUMMARY:${summary}`,
    'DESCRIPTION:BeeForReal Photography booking',
    'END:VEVENT',
    'END:VCALENDAR',
  ].join('\n')
  return `data:text/calendar;charset=utf8,${encodeURIComponent(ics)}`
}

export default function BookingSection() {
  const { services, pricing, team, addBooking } = useContent()
  const [step, setStep] = useState(0)
  const [confirmed, setConfirmed] = useState<null | ReturnType<typeof addBooking>>(null)

  const [form, setForm] = useState({
    serviceType: '',
    date: '',
    time: '',
    package: '',
    photographer: '',
    location: '',
    extras: [] as string[],
    name: '',
    email: '',
    phone: '',
    notes: '',
  })

  const set = <K extends keyof typeof form>(key: K, value: (typeof form)[K]) =>
    setForm((f) => ({ ...f, [key]: value }))

  const toggleExtra = (extra: string) =>
    setForm((f) => ({
      ...f,
      extras: f.extras.includes(extra) ? f.extras.filter((e) => e !== extra) : [...f.extras, extra],
    }))

  const canNext = () => {
    if (step === 0) return !!form.serviceType
    if (step === 1) return !!form.date && !!form.time
    if (step === 2) return !!form.package
    if (step === 3) return !!form.name && !!form.email && !!form.location
    return true
  }

  const submit = () => {
    const booking = addBooking(form)
    setConfirmed(booking)
  }

  if (confirmed) {
    return (
      <section id="booking" className="mx-auto max-w-2xl px-6 py-16 text-center">
        <div className="rounded-2xl border border-white/10 bg-graphite p-10">
          <div
            className="mx-auto mb-5 flex h-14 w-14 items-center justify-center rounded-full text-2xl text-ink"
            style={{ background: 'var(--color-secondary)' }}
          >
            ✓
          </div>
          <h3 className="font-display text-2xl text-paper">Booking request received</h3>
          <p className="mt-2 font-mono text-xs uppercase tracking-wider text-paper/50">
            Reference {confirmed.id}
          </p>
          <p className="mx-auto mt-4 max-w-sm font-body text-sm text-paper/60">
            No deposit is required to hold this slot — our team will confirm availability by
            email within 24 hours.
          </p>
          <div className="mt-6 flex flex-wrap justify-center gap-3">
            <a
              href={toICS(`BeeForReal: ${confirmed.serviceType}`, confirmed.date, confirmed.time)}
              download="beeforreal-booking.ics"
              className="rounded-full px-5 py-2.5 font-body text-sm font-medium text-ink"
              style={{ background: 'var(--color-secondary)' }}
            >
              Add to calendar
            </a>
            <button
              onClick={() => {
                setConfirmed(null)
                setStep(0)
                setForm({
                  serviceType: '',
                  date: '',
                  time: '',
                  package: '',
                  photographer: '',
                  location: '',
                  extras: [],
                  name: '',
                  email: '',
                  phone: '',
                  notes: '',
                })
              }}
              className="rounded-full border border-white/20 px-5 py-2.5 font-body text-sm text-paper hover:border-white/40"
            >
              Book another session
            </button>
          </div>
        </div>
      </section>
    )
  }

  return (
    <section id="booking" className="mx-auto max-w-3xl px-6 py-16">
      <div className="mb-10 text-center">
        <p className="mb-3 font-mono text-xs uppercase tracking-[0.3em] text-[var(--color-secondary)]">Book a session</p>
        <h2 className="font-display text-3xl text-paper sm:text-4xl">Check availability in a few steps.</h2>
        <p className="mt-3 font-body text-sm text-paper/50">No deposit or account needed — just a request our team confirms.</p>
      </div>

      <div className="mb-8 flex items-center justify-between">
        {STEPS.map((label, i) => (
          <div key={label} className="flex flex-1 items-center">
            <div className="flex flex-col items-center gap-1.5">
              <div
                className="flex h-8 w-8 items-center justify-center rounded-full font-mono text-xs"
                style={
                  i <= step
                    ? { background: 'var(--color-secondary)', color: '#0a0a0b' }
                    : { border: '1px solid rgba(255,255,255,0.15)', color: 'rgba(243,241,236,0.4)' }
                }
              >
                {i + 1}
              </div>
              <span className="hidden font-mono text-[10px] uppercase tracking-wider text-paper/40 sm:block">{label}</span>
            </div>
            {i < STEPS.length - 1 && (
              <div className="mx-2 h-px flex-1" style={{ background: i < step ? 'var(--color-secondary)' : 'rgba(255,255,255,0.1)' }} />
            )}
          </div>
        ))}
      </div>

      <div className="rounded-2xl border border-white/10 bg-graphite p-7">
        <AnimatePresence mode="wait">
          <motion.div
            key={step}
            initial={{ opacity: 0, x: 16 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -16 }}
            transition={{ duration: 0.25 }}
          >
            {step === 0 && (
              <div>
                <h3 className="mb-4 font-display text-lg text-paper">What kind of session?</h3>
                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                  {services.map((s) => (
                    <button
                      key={s.name}
                      onClick={() => set('serviceType', s.name)}
                      className={`rounded-xl border p-4 text-left transition focus-ring ${
                        form.serviceType === s.name ? 'border-[var(--color-secondary)]' : 'border-white/10 hover:border-white/25'
                      }`}
                    >
                      <p className="font-body text-sm text-paper">{s.name}</p>
                      <p className="font-mono text-[11px] text-paper/40">{s.price}</p>
                    </button>
                  ))}
                </div>
              </div>
            )}

            {step === 1 && (
              <div>
                <h3 className="mb-4 font-display text-lg text-paper">When works best?</h3>
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <label className="flex flex-col gap-1.5">
                    <span className="font-mono text-[10px] uppercase tracking-wider text-paper/40">Date</span>
                    <input
                      type="date"
                      value={form.date}
                      onChange={(e) => set('date', e.target.value)}
                      className="rounded-lg border border-white/15 bg-ink px-4 py-2.5 font-body text-sm text-paper focus-ring"
                    />
                  </label>
                  <label className="flex flex-col gap-1.5">
                    <span className="font-mono text-[10px] uppercase tracking-wider text-paper/40">Time</span>
                    <input
                      type="time"
                      value={form.time}
                      onChange={(e) => set('time', e.target.value)}
                      className="rounded-lg border border-white/15 bg-ink px-4 py-2.5 font-body text-sm text-paper focus-ring"
                    />
                  </label>
                </div>
                <label className="mt-4 flex flex-col gap-1.5">
                  <span className="font-mono text-[10px] uppercase tracking-wider text-paper/40">Preferred photographer (optional)</span>
                  <select
                    value={form.photographer}
                    onChange={(e) => set('photographer', e.target.value)}
                    className="rounded-lg border border-white/15 bg-ink px-4 py-2.5 font-body text-sm text-paper/80 focus-ring"
                  >
                    <option value="">No preference</option>
                    {team.map((t) => (
                      <option key={t.name} value={t.name}>{t.name} — {t.role}</option>
                    ))}
                  </select>
                </label>
              </div>
            )}

            {step === 2 && (
              <div>
                <h3 className="mb-4 font-display text-lg text-paper">Choose a package</h3>
                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                  {pricing.map((p) => (
                    <button
                      key={p.name}
                      onClick={() => set('package', p.name)}
                      className={`rounded-xl border p-4 text-left transition focus-ring ${
                        form.package === p.name ? 'border-[var(--color-secondary)]' : 'border-white/10 hover:border-white/25'
                      }`}
                    >
                      <p className="font-body text-sm text-paper">{p.name}</p>
                      <p className="font-mono text-[11px] text-paper/40">{p.price} {p.unit}</p>
                    </button>
                  ))}
                </div>
                <p className="mb-2 mt-5 font-mono text-[10px] uppercase tracking-wider text-paper/40">Optional extras</p>
                <div className="flex flex-wrap gap-2">
                  {EXTRAS.map((extra) => (
                    <button
                      key={extra}
                      onClick={() => toggleExtra(extra)}
                      className={`rounded-full border px-3 py-1.5 font-mono text-[11px] transition focus-ring ${
                        form.extras.includes(extra) ? 'border-transparent text-ink' : 'border-white/15 text-paper/60'
                      }`}
                      style={form.extras.includes(extra) ? { background: 'var(--color-secondary)' } : {}}
                    >
                      {extra}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {step === 3 && (
              <div>
                <h3 className="mb-4 font-display text-lg text-paper">Your details</h3>
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <input
                    placeholder="Full name"
                    value={form.name}
                    onChange={(e) => set('name', e.target.value)}
                    className="rounded-lg border border-white/15 bg-ink px-4 py-2.5 font-body text-sm text-paper placeholder:text-paper/40 focus-ring"
                  />
                  <input
                    type="email"
                    placeholder="Email"
                    value={form.email}
                    onChange={(e) => set('email', e.target.value)}
                    className="rounded-lg border border-white/15 bg-ink px-4 py-2.5 font-body text-sm text-paper placeholder:text-paper/40 focus-ring"
                  />
                  <input
                    placeholder="Phone"
                    value={form.phone}
                    onChange={(e) => set('phone', e.target.value)}
                    className="rounded-lg border border-white/15 bg-ink px-4 py-2.5 font-body text-sm text-paper placeholder:text-paper/40 focus-ring"
                  />
                  <input
                    placeholder="Location / venue"
                    value={form.location}
                    onChange={(e) => set('location', e.target.value)}
                    className="rounded-lg border border-white/15 bg-ink px-4 py-2.5 font-body text-sm text-paper placeholder:text-paper/40 focus-ring"
                  />
                </div>
                <textarea
                  rows={3}
                  placeholder="Anything else we should know?"
                  value={form.notes}
                  onChange={(e) => set('notes', e.target.value)}
                  className="mt-4 w-full rounded-lg border border-white/15 bg-ink px-4 py-2.5 font-body text-sm text-paper placeholder:text-paper/40 focus-ring"
                />
              </div>
            )}

            {step === 4 && (
              <div>
                <h3 className="mb-4 font-display text-lg text-paper">Review your request</h3>
                <dl className="space-y-2 font-mono text-[12px] text-paper/70">
                  {[
                    ['Session', form.serviceType],
                    ['Date & time', `${form.date} at ${form.time}`],
                    ['Package', form.package],
                    ['Photographer', form.photographer || 'No preference'],
                    ['Location', form.location],
                    ['Extras', form.extras.length ? form.extras.join(', ') : 'None'],
                    ['Contact', `${form.name} · ${form.email}${form.phone ? ' · ' + form.phone : ''}`],
                  ].map(([k, v]) => (
                    <div key={k} className="flex justify-between gap-4 border-b border-white/5 pb-2">
                      <dt className="text-paper/40">{k}</dt>
                      <dd className="text-right">{v}</dd>
                    </div>
                  ))}
                </dl>
              </div>
            )}
          </motion.div>
        </AnimatePresence>

        <div className="mt-7 flex justify-between border-t border-white/10 pt-5">
          <button
            onClick={() => setStep((s) => Math.max(0, s - 1))}
            disabled={step === 0}
            className="rounded-full border border-white/20 px-5 py-2 font-body text-sm text-paper disabled:opacity-30"
          >
            Back
          </button>
          {step < STEPS.length - 1 ? (
            <button
              onClick={() => canNext() && setStep((s) => s + 1)}
              disabled={!canNext()}
              className="rounded-full px-5 py-2 font-body text-sm font-medium text-ink disabled:opacity-40"
              style={{ background: 'var(--color-secondary)' }}
            >
              Continue
            </button>
          ) : (
            <button
              onClick={submit}
              className="rounded-full px-5 py-2 font-body text-sm font-medium text-ink"
              style={{ background: 'var(--color-secondary)' }}
            >
              Confirm booking request
            </button>
          )}
        </div>
      </div>
    </section>
  )
}
