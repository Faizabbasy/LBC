export interface TeamMember {
  id: string;
  name: string;
  role: string;
  category: 'leadership' | 'coaching';
  quote?: string;
  bio: string;
  achievements?: string[];
  photoUrl?: string; // Isi dengan path foto asli, misal: '/images/team/pandu.jpg'
  initials: string;
}

export const LEADERSHIP_TEAM: TeamMember[] = [
  {
    id: 'pandu-putra-wijaya',
    name: 'Pandu Putra Wijaya H.S.',
    role: 'Ketua Club',
    category: 'leadership',
    quote: 'Semuanya perlu melalui pembinaan yang baik dan benar.',
    bio: 'Memimpin arah visi, standar pembinaan jangka panjang, serta budaya disiplin dan sportivitas di Lycans Basketball Club Bogor.',
    photoUrl: '/images/team-pandu.jpg',
    initials: 'PW',
  },
  {
    id: 'sabrina-rahmati',
    name: 'Sabrina Rahmati',
    role: 'Management & Coach',
    category: 'leadership',
    bio: 'Mengelola operasional harian klub, komunikasi dengan orang tua dan anggota, penjadwalan sesi latihan, serta administrasi pendaftaran dan keanggotaan.',
    photoUrl: '/images/team-sabrina.jpg',
    initials: 'SR',
  },
];

export const COACHING_STAFF: TeamMember[] = [
  {
    id: 'coach-ramadani-daniel',
    name: 'Coach Ramadani Daniel',
    role: 'Coach',
    category: 'coaching',
    bio: 'Berpengalaman membangun fondasi teknik pemain muda dan strategi kompetisi, dengan rekam jejak prestasi di berbagai kejuaraan tingkat daerah dan divisi utama.',
    achievements: [
      'MKKS Rengasdengklok 2014/2015 — Juara 1',
      'MKKS Rengasdengklok 2015/2016 — Juara 2',
      'Kabupaten Karawang 2016/2017 — Juara 2',
      'Kabupaten Karawang 3x3 2017/2018 — Juara 1',
      'Divisi Utama Kabupaten Karawang 2017/2018 — Juara 2',
    ],
    photoUrl: '/images/team-ramadani.jpg',
    initials: 'RD',
  },
  {
    id: 'coach-alka',
    name: 'Coach Alka',
    role: 'Coach',
    category: 'coaching',
    bio: 'Fokus pada pengembangan intensitas bermain, pengambilan keputusan di lapangan (game IQ), dan pendampingan personal bagi setiap atlet.',
    achievements: [
      'Runner Up Vocational',
      'Runner Up Fazzio Yamaha Jabodetabek',
      'Runner Up Speak by Dedie Rachim',
      'Peringkat 3 Bogor City Open',
    ],
    photoUrl: '/images/team-alka.jpg',
    initials: 'CA',
  },
];
