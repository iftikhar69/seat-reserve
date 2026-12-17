export function MyBookingsDrawer({ isOpen, bookings, onClose, onCancelBooking }) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex justify-end bg-slate-900/40">
      <div className="flex h-full w-full max-w-sm flex-col bg-white p-5 shadow-xl">
        <div className="flex items-center justify-between border-b border-slate-200 pb-3">
          <h2 className="text-lg font-bold text-slate-900">My Bookings ({bookings.length})</h2>
          <button onClick={onClose} className="rounded-full px-2 py-1 text-slate-400 hover:bg-slate-100 hover:text-slate-700">✕</button>
        </div>

        <div className="flex-1 space-y-3 overflow-y-auto py-4">
          {bookings.length === 0 ? (
            <p className="text-center text-sm text-slate-500">No bookings yet.</p>
          ) : (
            bookings.map((b) => (
              <div key={b.id} className="space-y-1 rounded-xl border border-l-4 border-slate-200 border-l-indigo-400 bg-white p-3 text-sm shadow-sm">
                <div className="flex items-center justify-between font-semibold text-slate-900">
                  <span>{b.labCode} • {b.seatId}</span>
                  <button onClick={() => onCancelBooking(b.id)} className="rounded-full bg-rose-50 px-2.5 py-1 text-xs font-medium text-rose-600 hover:bg-rose-100">
                    Cancel
                  </button>
                </div>
                <p className="text-xs text-slate-600">{b.date} • {b.timeSlot}</p>
                <p className="text-xs text-slate-500">ID: {b.studentId}</p>
              </div>
            ))
          )}
        </div>

        <button onClick={onClose} className="w-full rounded-xl bg-linear-to-r from-indigo-500 to-violet-500 py-2.5 text-sm font-semibold text-white shadow-md shadow-indigo-200 hover:from-indigo-600 hover:to-violet-600">
          Done
        </button>
      </div>
    </div>
  );
}