import { motion } from 'framer-motion'
import { useContent } from '../context/ContentContext'

export default function Team() {
  const { team, siteSettings } = useContent()
  return (
    <section id="team" className="mx-auto max-w-7xl px-6 py-16">
      <div className="mb-12 max-w-lg">
        <p className="mb-3 font-mono text-xs uppercase tracking-[0.3em] text-[var(--color-secondary)]">{siteSettings.teamEyebrow}</p>
        <h2 className="font-display text-3xl text-paper sm:text-4xl">{siteSettings.teamTitle}</h2>
      </div>
      <div className="grid grid-cols-2 gap-6">
        {team.map((member, i) => (
          <motion.div
            key={member.name}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.5, delay: i * 0.08 }}
            className="group relative overflow-hidden rounded-2xl bg-graphite"
          >
            <div className="relative h-72 overflow-hidden">
              <img
                src={member.photo}
                alt={member.name}
                loading="lazy"
                className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-graphite via-transparent to-transparent" />
            </div>
            <div className="p-5">
              <h3 className="font-display text-lg text-paper">{member.name}</h3>
              <p className="font-mono text-[11px] uppercase tracking-wider text-[var(--color-secondary)]">{member.role}</p>
              <p className="mt-3 font-body text-[13px] leading-relaxed text-paper/60 opacity-0 max-h-0 transition-all duration-300 group-hover:opacity-100 group-hover:max-h-24">
                {member.bio}
              </p>
              <div className="mt-3 flex flex-wrap gap-1.5">
                {member.specialties.map((s) => (
                  <span key={s} className="rounded-full border border-white/10 px-2 py-0.5 font-mono text-[10px] text-paper/50">
                    {s}
                  </span>
                ))}
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  )
}
