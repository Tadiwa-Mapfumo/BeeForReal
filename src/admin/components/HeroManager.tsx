import { useContent } from '../../context/ContentContext'

export default function HeroManager() {
  const { hero, setHero } = useContent()

  const update = (index: number, value: string) => {
    setHero(hero.map((image, imageIndex) => (imageIndex === index ? value : image)))
  }

  const add = () => setHero([...hero, ''])
  const remove = (index: number) => setHero(hero.filter((_, imageIndex) => imageIndex !== index))

  return (
    <div className="max-w-3xl space-y-6">
      <div>
        <h2 className="font-display text-xl text-paper">Hero images</h2>
        <p className="mt-2 font-body text-sm text-paper/50">Manage the images that rotate behind the homepage hero.</p>
      </div>
      <div className="space-y-4">
        {hero.map((image, index) => (
          <div key={index} className="flex gap-3">
            <input
              value={image}
              onChange={(event) => update(index, event.target.value)}
              placeholder="Image URL"
              className="w-full rounded-lg border border-white/15 bg-transparent px-3 py-2 font-body text-sm text-paper focus-ring"
            />
            <button
              onClick={() => remove(index)}
              disabled={hero.length <= 1}
              className="rounded-lg border border-red-500/30 px-3 font-mono text-xs uppercase text-red-400 hover:bg-red-500/10 disabled:cursor-not-allowed disabled:opacity-30"
            >
              Remove
            </button>
          </div>
        ))}
      </div>
      <button
        onClick={add}
        className="rounded-full px-4 py-2 font-mono text-xs uppercase text-ink"
        style={{ background: 'var(--color-secondary)' }}
      >
        Add image
      </button>
    </div>
  )
}
