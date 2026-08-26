import { useRef, useState } from 'react'
import { useContent } from '../../context/ContentContext'

export default function DataManager() {
  const { exportJSON, importJSON, resetToDefaults } = useContent()
  const fileRef = useRef<HTMLInputElement>(null)
  const [message, setMessage] = useState('')

  const download = () => {
    const blob = new Blob([exportJSON()], { type: 'application/json' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = 'beeforreal-content.json'
    a.click()
    URL.revokeObjectURL(url)
  }

  const handleImport = (file: File) => {
    const reader = new FileReader()
    reader.onload = () => {
      const ok = importJSON(String(reader.result))
      setMessage(ok ? 'Content imported successfully.' : 'That file could not be read — check it is valid JSON exported from this dashboard.')
    }
    reader.readAsText(file)
  }

  return (
    <div className="max-w-xl space-y-8">
      <h2 className="font-display text-xl text-paper">Backup & data</h2>
      <p className="font-body text-sm text-paper/50">
        This dashboard stores everything in this browser's local storage — there's no server
        database. Export a backup regularly, and import it on another device or after clearing
        browser data.
      </p>

      <div className="rounded-xl border border-white/10 bg-graphite p-5">
        <h3 className="mb-2 font-body text-sm font-medium text-paper">Export</h3>
        <p className="mb-3 font-body text-xs text-paper/50">Download everything (gallery, team, services, pricing, testimonials, banners, bookings) as a JSON file.</p>
        <button onClick={download} className="rounded-full px-4 py-2 font-mono text-xs uppercase text-ink" style={{ background: 'var(--color-secondary)' }}>
          Download backup
        </button>
      </div>

      <div className="rounded-xl border border-white/10 bg-graphite p-5">
        <h3 className="mb-2 font-body text-sm font-medium text-paper">Import</h3>
        <p className="mb-3 font-body text-xs text-paper/50">Upload a previously exported JSON file. This replaces current content in this browser.</p>
        <input
          ref={fileRef}
          type="file"
          accept="application/json"
          onChange={(e) => e.target.files?.[0] && handleImport(e.target.files[0])}
          className="block font-body text-xs text-paper/60"
        />
        {message && <p className="mt-2 font-mono text-[11px] text-paper/50">{message}</p>}
      </div>

      <div className="rounded-xl border border-red-500/20 bg-graphite p-5">
        <h3 className="mb-2 font-body text-sm font-medium text-paper">Reset</h3>
        <p className="mb-3 font-body text-xs text-paper/50">Discard all edits in this browser and restore the original placeholder content.</p>
        <button
          onClick={() => confirm('Reset all content to defaults? This cannot be undone.') && resetToDefaults()}
          className="rounded-full border border-red-500/40 px-4 py-2 font-mono text-xs uppercase text-red-400 hover:bg-red-500/10"
        >
          Reset to defaults
        </button>
      </div>
    </div>
  )
}
