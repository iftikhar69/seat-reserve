<div align="center">
  <h1>SeatReserve</h1>
  <p><strong>Find your campus computer lab seat, skip the queue.</strong></p>

  <p>
    <img src="https://img.shields.io/badge/React-JSX-61DAFB?style=flat-square&logo=react&logoColor=white" alt="React" />
    <img src="https://img.shields.io/badge/Vite-Fast-646CFF?style=flat-square&logo=vite&logoColor=white" alt="Vite" />
    <img src="https://img.shields.io/badge/Tailwind_CSS-v4-38B2AC?style=flat-square&logo=tailwindcss&logoColor=white" alt="Tailwind CSS" />
    <img src="https://img.shields.io/badge/Storage-localStorage-4F46E5?style=flat-square" alt="localStorage" />
  </p>

  <img src="./public/lab-model.gif" alt="SeatReserve Lab Model Preview" width="85%" />
</div>

---

## About The Project

**SeatReserve** is a lightweight, fast, and minimalist web app for booking campus computer lab workstations. Students can check live seat availability, filter labs by building or time slot, and reserve a desk in seconds—with zero clutter.

## Key Features

- **Live Filtering:** Search by lab name/code, building, date, and time slot.
- **Visual Seat Picker:** Instantly see which seats are **open** (emerald) or **taken** (rose) inside each lab.
- **Instant Reservations:** Enter a Student ID to lock in a workstation right away.
- **My Bookings Drawer:** View all active bookings and cancel any reservation with one click to free the seat immediately.
- **Persistent State:** Bookings are saved directly in the browser using `localStorage`, so nothing is lost on refresh.

## Project Structure

The codebase is kept intentionally small and modular:

```text
seat-reserve/
├── public/
│   └── lab-model.gif          # Hero banner animation
├── src/
│   ├── components/
│   │   ├── FilterBar.jsx      # Search, building, date & time filters
│   │   ├── LabCatalogGrid.jsx # Lab cards with live open-seat counts
│   │   ├── BookingModal.jsx   # Interactive seat grid & Student ID form
│   │   └── MyBookingsDrawer.jsx # Slide-over list of saved bookings
│   ├── data/
│   │   └── mockLabs.js        # Sample labs, seats & time slots
│   ├── App.jsx                # Main state & localStorage logic
│   └── index.css              # Tailwind CSS v4 import
└── vite.config.js