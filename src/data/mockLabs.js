export const TIME_SLOTS = [
  '09:00 - 11:00',
  '11:00 - 13:00',
  '13:30 - 15:30',
  '15:30 - 17:30',
];

function createSeats(prefix, count) {
  return Array.from({ length: count }, (_, index) => {
    const number = index + 1;
    return {
      id: `${prefix}-${String(number).padStart(2, '0')}`,
      label: `${prefix}-${String(number).padStart(2, '0')}`,
      hasDualMonitor: number % 2 === 0,
      hasPowerOutlet: number % 3 !== 0,
    };
  });
}

export const INITIAL_LABS = [
  {
    id: 'lab-cs-101',
    code: 'CS-101',
    name: 'Software Engineering Lab',
    building: 'Academic Block A',
    floor: '1st Floor',
    department: 'Computer Science',
    capacity: 12,
    hardwareSummary: 'Core i7 • 16GB RAM • 27" IPS',
    softwareTags: ['VS Code', 'Node.js', 'Docker', 'Git'],
    seats: createSeats('A', 12),
  },
  {
    id: 'lab-ai-204',
    code: 'AI-204',
    name: 'AI & Data Science Lab',
    building: 'Academic Block A',
    floor: '2nd Floor',
    department: 'Software Engineering',
    capacity: 8,
    hardwareSummary: 'RTX 4070 • 32GB RAM • Dual Monitor',
    softwareTags: ['Python', 'CUDA', 'PyTorch', 'Jupyter'],
    seats: createSeats('B', 8),
  },
  {
    id: 'lab-net-105',
    code: 'NET-105',
    name: 'Networking & Security Lab',
    building: 'Engineering Block',
    floor: 'Ground Floor',
    department: 'IT',
    capacity: 10,
    hardwareSummary: 'Ryzen 7 • 16GB RAM • Linux Dual-Boot',
    softwareTags: ['Wireshark', 'Cisco Packet Tracer', 'Linux', 'Docker'],
    seats: createSeats('C', 10),
  },
  {
    id: 'lab-media-302',
    code: 'MED-302',
    name: 'UI/UX & Media Studio',
    building: 'Innovation Center',
    floor: '3rd Floor',
    department: 'Design & CS',
    capacity: 6,
    hardwareSummary: 'Apple M2 • 24GB RAM • 4K Color Display',
    softwareTags: ['Figma', 'VS Code', 'DaVinci Resolve'],
    seats: createSeats('D', 6),
  },
];

export const INITIAL_BOOKINGS = [
  {
    id: 'bk-1001',
    labId: 'lab-cs-101',
    labCode: 'CS-101',
    labName: 'Software Engineering Lab',
    seatId: 'A-01',
    date: new Date().toISOString().split('T')[0],
    timeSlot: '09:00 - 11:00',
    studentId: 'STU-2026-01',
    instantCheckIn: true,
    autoExtend: false,
  },
  {
    id: 'bk-1002',
    labId: 'lab-cs-101',
    labCode: 'CS-101',
    labName: 'Software Engineering Lab',
    seatId: 'A-02',
    date: new Date().toISOString().split('T')[0],
    timeSlot: '09:00 - 11:00',
    studentId: 'STU-2026-02',
    instantCheckIn: true,
    autoExtend: true,
  },
];