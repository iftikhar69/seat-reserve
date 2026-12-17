export function LabCatalogGrid({ labs, occupiedSeatsByLab, onSelectLab }) {
  if (labs.length === 0) {
    return (
      <div className="rounded-2xl border border-dashed border-slate-300 bg-white p-8 text-center text-sm text-slate-500">
        No labs found.
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
      {labs.map((lab) => {
        const occupied = (occupiedSeatsByLab[lab.id] || []).length;
        const openSeats = lab.capacity - occupied;

        return (
          <div
            key={lab.id}
            className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md"
          >
            <div>
              <div className="flex items-center justify-between text-xs">
                <span className="rounded-full bg-indigo-50 px-2.5 py-1 font-mono font-semibold text-indigo-600">{lab.code}</span>
                <span
                  className={`rounded-full px-2.5 py-1 font-semibold ${
                    openSeats === 0 ? 'bg-rose-50 text-rose-600' : 'bg-emerald-50 text-emerald-600'
                  }`}
                >
                  {openSeats}/{lab.capacity} open
                </span>
              </div>
              <h3 className="mt-3 font-bold text-slate-900">{lab.name}</h3>
              <p className="text-xs text-slate-500">{lab.building} • {lab.floor}</p>
              <p className="mt-2 text-xs text-slate-600">{lab.hardwareSummary}</p>
            </div>
            <button
              disabled={openSeats === 0}
              onClick={() => onSelectLab(lab)}
              className="mt-4 w-full rounded-xl bg-linear-to-r from-indigo-500 to-violet-500 py-2.5 text-sm font-semibold text-white shadow-md shadow-indigo-100 hover:from-indigo-600 hover:to-violet-600 disabled:bg-none disabled:bg-slate-100 disabled:text-slate-400 disabled:shadow-none"
            >
              {openSeats === 0 ? 'Full' : 'Select Seat'}
            </button>
          </div>
        );
      })}
    </div>
  );
}