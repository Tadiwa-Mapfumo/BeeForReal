import { useContent } from '../../context/ContentContext'

const STATUS_COLORS: Record<string, string> = {
  pending: '#d4af37',
  confirmed: '#2f9e5b',
  cancelled: '#c81e2c',
}

export default function BookingsManager() {
  const { bookings, updateBookingStatus, deleteBooking } = useContent()

  if (bookings.length === 0) {
    return (
      <div>
        <h2 className="mb-6 font-display text-xl text-paper">Bookings</h2>
        <p className="font-body text-sm text-paper/50">No booking requests yet — they'll appear here as visitors submit the booking form.</p>
      </div>
    )
  }

  return (
    <div>
      <h2 className="mb-6 font-display text-xl text-paper">Bookings ({bookings.length})</h2>
      <div className="overflow-x-auto rounded-xl border border-white/10">
        <table className="w-full text-left text-sm">
          <thead className="bg-graphite font-mono text-[10px] uppercase tracking-wider text-paper/40">
            <tr>
              <th className="p-3">Client</th>
              <th className="p-3">Session</th>
              <th className="p-3">Date</th>
              <th className="p-3">Package</th>
              <th className="p-3">Status</th>
              <th className="p-3">Actions</th>
            </tr>
          </thead>
          <tbody>
            {bookings.map((b) => (
              <tr key={b.id} className="border-t border-white/5">
                <td className="p-3 text-paper/80">
                  {b.name}
                  <div className="font-mono text-[10px] text-paper/40">{b.email}</div>
                </td>
                <td className="p-3 text-paper/70">{b.serviceType}</td>
                <td className="p-3 text-paper/70">{b.date} {b.time}</td>
                <td className="p-3 text-paper/70">{b.package}</td>
                <td className="p-3">
                  <select
                    value={b.status}
                    onChange={(e) => updateBookingStatus(b.id, e.target.value as typeof b.status)}
                    className="rounded border border-white/10 bg-ink px-2 py-1 font-mono text-[11px]"
                    style={{ color: STATUS_COLORS[b.status] }}
                  >
                    <option value="pending">Pending</option>
                    <option value="confirmed">Confirmed</option>
                    <option value="cancelled">Cancelled</option>
                  </select>
                </td>
                <td className="p-3">
                  <button onClick={() => deleteBooking(b.id)} className="font-mono text-[11px] text-red-400 hover:underline">
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}
