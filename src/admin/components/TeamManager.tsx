import { useContent, type TeamMember } from '../../context/ContentContext'

export default function TeamManager() {
  const { team, setTeam } = useContent()

  const update = (i: number, patch: Partial<TeamMember>) =>
    setTeam(team.map((t, idx) => (idx === i ? { ...t, ...patch } : t)))
  const remove = (i: number) => setTeam(team.filter((_, idx) => idx !== i))
  const add = () =>
    setTeam([
      ...team,
      {
        name: 'New team member',
        role: 'Photographer',
        photo: 'https://picsum.photos/seed/new-team/600/700',
        bio: '',
        specialties: [],
        social: { instagram: '#', linkedin: '#' },
      },
    ])

  return (
    <div>
      <div className="mb-6 flex items-center justify-between">
        <h2 className="font-display text-xl text-paper">Team ({team.length})</h2>
        <button onClick={add} className="rounded-full px-4 py-2 font-mono text-xs uppercase text-ink" style={{ background: 'var(--color-secondary)' }}>
          + Add member
        </button>
      </div>
      <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
        {team.map((t, i) => (
          <div key={i} className="rounded-xl border border-white/10 bg-graphite p-4">
            <div className="mb-3 flex gap-3">
              <img src={t.photo} alt="" className="h-20 w-20 rounded-lg object-cover" />
              <div className="flex-1 space-y-2">
                <input
                  value={t.name}
                  onChange={(e) => update(i, { name: e.target.value })}
                  placeholder="Name"
                  className="w-full rounded border border-white/10 bg-ink px-2 py-1.5 text-sm text-paper"
                />
                <input
                  value={t.role}
                  onChange={(e) => update(i, { role: e.target.value })}
                  placeholder="Role"
                  className="w-full rounded border border-white/10 bg-ink px-2 py-1.5 text-xs text-paper"
                />
              </div>
            </div>
            <input
              value={t.photo}
              onChange={(e) => update(i, { photo: e.target.value })}
              placeholder="Photo URL"
              className="mb-2 w-full rounded border border-white/10 bg-ink px-2 py-1.5 font-mono text-[11px] text-paper"
            />
            <textarea
              value={t.bio}
              onChange={(e) => update(i, { bio: e.target.value })}
              placeholder="Bio"
              rows={2}
              className="mb-2 w-full rounded border border-white/10 bg-ink px-2 py-1.5 text-xs text-paper"
            />
            <input
              value={t.specialties.join(', ')}
              onChange={(e) => update(i, { specialties: e.target.value.split(',').map((s) => s.trim()).filter(Boolean) })}
              placeholder="Specialties, comma separated"
              className="mb-3 w-full rounded border border-white/10 bg-ink px-2 py-1.5 text-xs text-paper"
            />
            <button onClick={() => remove(i)} className="w-full rounded border border-red-500/30 py-1.5 text-xs text-red-400 hover:bg-red-500/10">
              Delete
            </button>
          </div>
        ))}
      </div>
    </div>
  )
}
