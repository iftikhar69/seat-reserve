export function FilterBar({ filters, timeSlots, onFilterChange }) {
  return (
    <div className="grid grid-cols-1 gap-3 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm sm:grid-cols-2 lg:grid-cols-4">
      <input
        type="text"
        placeholder="Search lab..."
        value={filters.searchQuery}
        onChange={(e) => onFilterChange({ searchQuery: e.target.value })}
        className="rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-sm focus:border-indigo-400 focus:bg-white focus:outline-none focus:ring-2 focus:ring-indigo-100"
      />
      <select
        value={filters.building}
        onChange={(e) => onFilterChange({ building: e.target.value })}
        className="rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-sm focus:border-indigo-400 focus:bg-white focus:outline-none focus:ring-2 focus:ring-indigo-100"
      >
        <option value="ALL">All Buildings</option>
        <option value="Academic Block A">Academic Block A</option>
        <option value="Engineering Block">Engineering Block</option>
        <option value="Innovation Center">Innovation Center</option>
      </select>
      <input
        type="date"
        value={filters.date}
        onChange={(e) => onFilterChange({ date: e.target.value })}
        className="rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-sm focus:border-indigo-400 focus:bg-white focus:outline-none focus:ring-2 focus:ring-indigo-100"
      />
      <select
        value={filters.timeSlot}
        onChange={(e) => onFilterChange({ timeSlot: e.target.value })}
        className="rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-sm focus:border-indigo-400 focus:bg-white focus:outline-none focus:ring-2 focus:ring-indigo-100"
      >
        {timeSlots.map((slot) => (
          <option key={slot} value={slot}>{slot}</option>
        ))}
      </select>
    </div>
  );
}