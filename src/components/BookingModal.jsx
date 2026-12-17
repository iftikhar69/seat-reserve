import { useState } from 'react';

export function BookingModal({ lab, selectedDate, selectedTimeSlot, occupiedSeatIds, onClose, onConfirmBooking }) {
  const [seatId, setSeatId] = useState(null);
  const [studentId, setStudentId] = useState('');
  const [error, setError] = useState('');

  if (!lab) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!seatId) return setError('Pick a seat first.');
    if (!studentId.trim()) return setError('Enter your Student ID.');

    onConfirmBooking({
      labId: lab.id,
      labCode: lab.code,
      labName: lab.name,
      seatId,
      date: selectedDate,
      timeSlot: selectedTimeSlot,
      studentId: studentId.trim().toUpperCase(),
    });
    setSeatId(null);
    setStudentId('');
    setError('');
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/40 p-4">
      <form onSubmit={handleSubmit} className="w-full max-w-lg space-y-5 rounded-3xl bg-white p-6 shadow-xl">
        <div className="flex items-start justify-between">
          <div>
            <h2 className="text-lg font-bold text-slate-900">{lab.code} — {lab.name}</h2>
            <p className="mt-1 w-fit rounded-full bg-indigo-50 px-2.5 py-0.5 text-xs font-medium text-indigo-600">
              {selectedDate} • {selectedTimeSlot}
            </p>
          </div>
          <button type="button" onClick={onClose} className="rounded-full px-2 py-1 text-slate-400 hover:bg-slate-100 hover:text-slate-700">✕</button>
        </div>

        <div className="grid grid-cols-4 gap-2">
          {lab.seats.map((seat) => {
            const isTaken = occupiedSeatIds.includes(seat.id);
            const isSelected = seatId === seat.id;
            return (
              <button
                key={seat.id}
                type="button"
                disabled={isTaken}
                onClick={() => { setSeatId(seat.id); setError(''); }}
                className={`rounded-xl border py-2.5 text-xs font-semibold transition ${
                  isTaken ? 'cursor-not-allowed border-rose-100 bg-rose-50 text-rose-300'
                  : isSelected ? 'border-transparent bg-linear-to-r from-indigo-500 to-violet-500 text-white shadow-md shadow-indigo-200'
                  : 'border-emerald-200 bg-emerald-50 text-emerald-700 hover:border-emerald-400'
                }`}
              >
                {seat.label}
              </button>
            );
          })}
        </div>

        <input
          type="text"
          placeholder="Student ID (e.g. STU-2026-09)"
          value={studentId}
          onChange={(e) => { setStudentId(e.target.value); setError(''); }}
          className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2.5 text-sm focus:border-indigo-400 focus:bg-white focus:outline-none focus:ring-2 focus:ring-indigo-100"
        />

        {error && <p className="rounded-lg bg-rose-50 px-3 py-2 text-xs font-medium text-rose-600">{error}</p>}

        <div className="flex justify-end gap-2">
          <button type="button" onClick={onClose} className="rounded-xl border border-slate-200 px-4 py-2 text-sm text-slate-600 hover:bg-slate-50">Cancel</button>
          <button type="submit" className="rounded-xl bg-linear-to-r from-indigo-500 to-violet-500 px-5 py-2 text-sm font-semibold text-white shadow-md shadow-indigo-200 hover:from-indigo-600 hover:to-violet-600">Confirm</button>
        </div>
      </form>
    </div>
  );
}