export interface ProgramDivision {
  id: string;
  code: string;
  name: string;
  ageRange: string;
  level: string;
  summary: string;
  focusAreas: string[];
  sessionFormat: string;
}

export interface ScheduleSlot {
  id: string;
  day: string;
  time: string;
  division: string;
  focus: string;
  court: string;
}

export const PROGRAMS: ProgramDivision[] = [
  {
    id: 'kids-foundations',
    code: 'DIVISI 01',
    name: 'Kids & Foundations',
    ageRange: 'Usia 6 – 10 Tahun',
    level: 'Beginner & Early Development',
    summary:
      'Membangun koordinasi gerak, kecintaan pada bola basket, serta teknik dasar yang benar sejak dini dalam suasana suportif dan terarah.',
    focusAreas: [
      'Koordinasi motorik, kelincahan, dan balance footwork',
      'Dasar dribbling, passing, dan lay-up dua tangan',
      'Postur shooting yang benar sesuai jangkauan usia',
      'Pengenalan aturan permainan dan kerja sama tim',
    ],
    sessionFormat: '90 menit / sesi • Kelompok kecil dengan koreksi langsung',
  },
  {
    id: 'youth-ku',
    code: 'DIVISI 02',
    name: 'Youth / KU Divisions',
    ageRange: 'KU 12 • KU 14 • KU 16',
    level: 'Intermediate & Competitive Prep',
    summary:
      'Pembinaan terstruktur untuk pemain usia sekolah yang ingin naik level secara teknik, pemahaman taktik (game IQ), dan kesiapan turnamen.',
    focusAreas: [
      'Ball-handling di bawah tekanan dan finishing di sekitar ring',
      'Spacing, read-and-react offense, serta rotasi pertahanan tim',
      'Competitive drills 1v1, 3v3, hingga 5v5 half-court & transition',
      'Evaluasi progres individu oleh tim pelatih',
    ],
    sessionFormat: '120 menit / sesi • Drill intensif + scrimmage terarah',
  },
  {
    id: 'teen-adult',
    code: 'DIVISI 03',
    name: 'KU 17–18',
    ageRange: 'Usia 17 – 18 Tahun',
    level: 'Senior Youth & Competitive',
    summary:
      'Program pembinaan khusus kategori KU 17–18 untuk mematangkan eksekusi taktikal, konsistensi performa, dan kesiapan menghadapi turnamen tingkat senior muda.',
    focusAreas: [
      'Konsistensi shooting mechanics & shot creation di tempo tinggi',
      'Eksekusi taktik half-court, pick-and-roll, dan team defense',
      'Basketball conditioning dan pencegahan cedera di lapangan',
      'Sesi sparring terukur dengan umpan balik personal dari coach',
    ],
    sessionFormat: '120 menit / sesi • Tempo tinggi & feedback taktikal',
  },
];

export const TRAINING_SCHEDULE: ScheduleSlot[] = [
  {
    id: 'tue-youth',
    day: 'Selasa',
    time: '16.00 – 18.00 WIB',
    division: 'Youth / KU 12 & KU 14',
    focus: 'Fundamentals, Footwork & Shooting Mechanics',
    court: 'Lapangan Utama Bogor',
  },
  {
    id: 'thu-competitive',
    day: 'Kamis',
    time: '16.30 – 18.30 WIB',
    division: 'Youth / KU 16 & Teen',
    focus: 'Game IQ, Team Defense & Competitive Drills',
    court: 'Lapangan Utama Bogor',
  },
  {
    id: 'sat-kids',
    day: 'Sabtu',
    time: '07.30 – 09.00 WIB',
    division: 'Kids & Foundations',
    focus: 'Motorik, Ball-Handling & Mini Games',
    court: 'Lapangan Utama Bogor',
  },
  {
    id: 'sat-youth',
    day: 'Sabtu',
    time: '09.00 – 11.00 WIB',
    division: 'Youth / KU Divisions',
    focus: 'Scrimmage, Transition & Tactical Review',
    court: 'Lapangan Utama Bogor',
  },
  {
    id: 'sun-adult',
    day: 'Minggu',
    time: '08.00 – 10.00 WIB',
    division: 'KU 17–18',
    focus: 'Conditioning, Half-Court Execution & Sparring',
    court: 'Lapangan Utama Bogor',
  },
];

export const COURT_LOCATION = {
  venueName: 'Homecourt Lycans Basketball Club — Bogor',
  addressPlaceholder: 'Area Kota Bogor, Jawa Barat (Detail titik lapangan dikirim saat konfirmasi trial via WhatsApp)',
  cityRegion: 'Bogor, Jawa Barat',
  notes: 'Harap hadir 15 menit sebelum sesi dimulai untuk pemanasan dan briefing lapangan.',
  googleMapsUrl: 'https://maps.google.com/?q=Bogor+Indonesia',
};
