/* ============================================================
   P&O INTERNATIONAL LEARNING ACADEMY, SHARED EVENTS DATA
   Single source of truth used by calendar.html and index.html
   ============================================================ */

var PO_EVENTS = {
  // ── TERM 1 ──
  '2025-9-8':   [{ title: 'First Day of School 2025–26 · International Literacy Day', time: '7:30 AM Nationwide', gold: true }],
  '2025-10-5':  [{ title: "World Teachers' Day", time: 'All Day', gold: false }],
  '2025-10-15': [{ title: 'Global Handwashing Day', time: 'All Day', gold: false }],
  '2025-10-17': [{ title: 'National Guidance &amp; Counselling Day', time: 'All Day', gold: false }],
  '2025-11-20': [{ title: 'International Day of Philosophy', time: 'All Day', gold: false }],
  '2025-11-28': [{ title: 'End of Term 1, Report Cards Distributed', time: '3:30 PM', gold: true }],
  // ── TERM 2 ──
  '2025-12-1':  [{ title: 'Term 2 Begins (Part 1)', time: '7:30 AM', gold: true }],
  '2025-12-19': [{ title: 'Christmas Holidays Begin', time: '3:30 PM', gold: false }],
  '2026-1-5':   [{ title: 'School Resumes, Term 2 (Part 2)', time: '7:30 AM', gold: true }],
  '2026-1-26':  [{ title: 'National Week of Bilingualism Begins', time: 'All Week', gold: false }],
  '2026-2-3':   [{ title: 'Youth Week Begins', time: 'All Week', gold: false }],
  '2026-2-21':  [{ title: 'International Mother Language Day', time: 'All Day', gold: false }],
  '2026-3-6':   [{ title: 'End of Term 2 · Arts &amp; Culture Day · Commonwealth Day', time: '3:30 PM', gold: true }],
  // ── TERM 3 ──
  '2026-3-9':   [{ title: 'Term 3 Begins (Part 1)', time: '7:30 AM', gold: true }],
  '2026-3-12':  [{ title: 'Open Business Days', time: 'All Day', gold: false }],
  '2026-3-20':  [{ title: '"La Francophonie" Day', time: 'All Day', gold: false }],
  '2026-4-2':   [{ title: 'Easter Holidays Begin', time: '3:30 PM', gold: false }],
  '2026-4-20':  [{ title: 'School Resumes, Term 3 (Part 2)', time: '7:30 AM', gold: true }],
  '2026-4-23':  [{ title: 'Mock FSLC / CEP-Blanc Pre-Testing', time: 'All Day', gold: false }],
  '2026-4-27':  [{ title: 'Practical PE Tests Begin', time: 'All Day', gold: false }],
  // ── EXAMS &amp; END OF YEAR ──
  '2026-5-11':  [{ title: 'Official Examinations Begin, Basic Education', time: 'All Day', gold: false }],
  '2026-5-14':  [{ title: 'Ascension Day', time: 'All Day', gold: false }],
  '2026-5-15':  [{ title: 'Practical PE Tests End', time: 'All Day', gold: false }],
  '2026-5-20':  [{ title: 'Fête Nationale, National Day', time: 'All Day', gold: true }],
  '2026-6-6':   [{ title: 'World Environment Day', time: 'All Day', gold: false }],
  '2026-6-12':  [{ title: 'Summer Holidays Begin, Nursery &amp; Primary', time: '3:30 PM', gold: true }],
  '2026-7-31':  [{ title: 'End of School Year 2025–26 · Official Exams End', time: '3:30 PM', gold: true }],
};

var PO_HOLIDAY_RANGES = [
  { start: new Date(2025, 11, 19), end: new Date(2026,  0,  4) }, // Christmas break
  { start: new Date(2026,  3,  2), end: new Date(2026,  3, 19) }, // Easter break
  { start: new Date(2026,  5, 12), end: new Date(2026,  8,  6) }, // Summer break
];

var PO_HOLIDAY_DATES = {
  '2026-2-11': true,
  '2026-5-1':  true,
  '2026-5-14': true,
  '2026-5-20': true,
};
