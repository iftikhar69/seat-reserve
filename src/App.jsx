import { useState, useEffect } from 'react';
import { INITIAL_LABS, INITIAL_BOOKINGS, TIME_SLOTS } from './data/mockLabs';
import { FilterBar } from './components/FilterBar';
import { LabCatalogGrid } from './components/LabCatalogGrid';
import { BookingModal } from './components/BookingModal';
import { MyBookingsDrawer } from './components/MyBookingsDrawer';

export default function App() {
  const [bookings, setBookings] = useState(() =>
    JSON.parse(localStorage.getItem('seat_reserve_bookings')) || INITIAL_BOOKINGS
  );
  const [filters, setFilters] = useState({ searchQuery: '', building: 'ALL', date: new Date().toISOString().split('T')[0], timeSlot: TIME_SLOTS[0] });
  const [selectedLab, setSelectedLab] = useState(null);
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);

  useEffect(() => {
    localStorage.setItem('seat_reserve_bookings', JSON.stringify(bookings));
  }, [bookings]);

  const occupiedSeatsByLab = {};
  bookings.forEach((b) => {
    if (b.date === filters.date && b.timeSlot === filters.timeSlot) {
      occupiedSeatsByLab[b.labId] = [...(occupiedSeatsByLab[b.labId] || []), b.seatId];
    }
  });

  const filteredLabs = INITIAL_LABS.filter((lab) =>
    (filters.building === 'ALL' || lab.building === filters.building) &&
    (lab.name + lab.code).toLowerCase().includes(filters.searchQuery.toLowerCase())
  );

  const onConfirm = (data) => {
    setBookings([{ ...data, id: `bk-${Date.now()}` }, ...bookings]);
    setSelectedLab(null);
    setIsDrawerOpen(true);
  };

  return (
    <div className="min-h-screen bg-[#F7F8FC] text-slate-900">
      <header className="sticky top-0 z-10 flex items-center justify-between border-b border-slate-200 bg-white px-6 py-3">
        <h1 className="bg-linear-to-r from-indigo-600 to-violet-500 bg-clip-text text-xl font-extrabold text-transparent">
          SeatReserve
        </h1>
        <button
          onClick={() => setIsDrawerOpen(true)}
          className="rounded-full bg-linear-to-r from-indigo-500 to-violet-500 px-4 py-2 text-sm font-semibold text-white shadow-md shadow-indigo-200 hover:from-indigo-600 hover:to-violet-600"
        >
          My Bookings ({bookings.length})
        </button>
      </header>

      <main className="mx-auto max-w-5xl space-y-6 p-4 sm:p-6">
        <section className="grid overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm md:grid-cols-2">
          <div className="flex flex-col justify-center gap-3 p-6 sm:p-8">
            <span className="w-fit rounded-full bg-indigo-50 px-3 py-1 text-xs font-semibold text-indigo-600">
              Campus computer labs
            </span>
            <h2 className="text-2xl font-extrabold text-slate-900 sm:text-3xl">
              Find your seat,{' '}
              <span className="bg-linear-to-r from-indigo-500 to-violet-500 bg-clip-text text-transparent">
                skip the queue
              </span>
            </h2>
            <p className="text-sm text-slate-500">
              Pick a lab, choose a time, and reserve your computer in seconds.
            </p>
          </div>
          <div className="bg-linear-to-br from-indigo-100 to-violet-100 p-4">
            <img
              src="./lab-model.gif"
              alt="Lab model"
              className="h-48 w-full rounded-2xl border-4 border-white object-cover shadow-md md:h-full"
            />
          </div>
        </section>

        <FilterBar filters={filters} timeSlots={TIME_SLOTS} onFilterChange={(p) => setFilters({ ...filters, ...p })} />
        <LabCatalogGrid labs={filteredLabs} occupiedSeatsByLab={occupiedSeatsByLab} onSelectLab={setSelectedLab} />
      </main>

      <BookingModal lab={selectedLab} selectedDate={filters.date} selectedTimeSlot={filters.timeSlot} occupiedSeatIds={selectedLab ? occupiedSeatsByLab[selectedLab.id] || [] : []} onClose={() => setSelectedLab(null)} onConfirmBooking={onConfirm} />
      <MyBookingsDrawer isOpen={isDrawerOpen} bookings={bookings} onClose={() => setIsDrawerOpen(false)} onCancelBooking={(id) => setBookings(bookings.filter((b) => b.id !== id))} />
    </div>
  );
}