export type GalleryCategory =
  | 'All'
  | 'Tournaments'
  | 'Training Sessions'
  | 'Member Spotlights'
  | 'Events';

export interface GalleryItem {
  id: string;
  title: string;
  category: Exclude<GalleryCategory, 'All'>;
  dateLabel: string;
  caption: string;
  aspect: 'landscape' | 'portrait' | 'square';
  imageUrl?: string; // Ganti dengan URL/path foto dokumentasi asli klub
  tag?: string;
}

export const GALLERY_CATEGORIES: GalleryCategory[] = [
  'All',
  'Tournaments',
  'Training Sessions',
  'Member Spotlights',
  'Events',
];

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'gal-ramadhan-cup-2026',
    title: 'Runner Up — Ramadhan Cup 2026 (KU 17–18)',
    category: 'Tournaments',
    dateLabel: '2026 • KU 17–18',
    caption: 'Skuad Lycans KU 17–18 meraih podium Runner Up pada kejuaraan Ramadhan Cup 2026.',
    aspect: 'landscape',
    imageUrl: '/images/ku17-ramadhan-cup-2026.jpg',
    tag: 'Runner Up',
  },
  {
    id: 'gal-ku17-squad-2026',
    title: 'Skuad Resmi Lycans KU 17–18',
    category: 'Member Spotlights',
    dateLabel: '2026 • Bogor',
    caption: 'Foto bersama skuad KU 17–18 dan jajaran pelatih Lycans Basketball Club sebelum bertanding.',
    aspect: 'landscape',
    imageUrl: '/images/ku17-squad-2026.jpg',
    tag: 'KU 17–18 Squad',
  },
  {
    id: 'gal-ku15-roster-2026',
    title: 'The Roster — Festival Garuda Acalapati 2026 (KU 15–16)',
    category: 'Tournaments',
    dateLabel: '2026 • KU 15–16',
    caption: 'Skuad resmi Lycans KU 15–16 pada ajang Festival Garuda Acalapati 2026.',
    aspect: 'square',
    imageUrl: '/images/ku15-roster-acalapati-2026.jpg',
    tag: 'Festival Garuda Acalapati',
  },
  {
    id: 'gal-ku15-action-2026',
    title: 'Aksi Lapangan Skuad KU 15–16',
    category: 'Member Spotlights',
    dateLabel: '2026 • KU 15–16',
    caption: 'Kolase aksi pemain KU 15–16 Lycans Basketball Club dalam kompetisi Garuda Acalapati.',
    aspect: 'square',
    imageUrl: '/images/ku15-action-collage.jpg',
    tag: 'KU 15–16 Action',
  },
  {
    id: 'gal-ku8-action',
    title: 'Aksi Lapangan KU 8–10 (Kids & Foundations)',
    category: 'Training Sessions',
    dateLabel: 'KU 8–10 • Bogor',
    caption: 'Semangat pemain usia dini Lycans KU 8–10 saat sesi game dan penguasaan bola.',
    aspect: 'portrait',
    imageUrl: '/images/ku8-action.jpg',
    tag: 'KU 8–10',
  },
  {
    id: 'gal-ku8-training',
    title: 'Briefing & Latihan Dasar KU 8–10',
    category: 'Training Sessions',
    dateLabel: 'KU 8–10 • Indoor Court',
    caption: 'Pendampingan langsung pelatih di tengah lapangan untuk membangun dasar yang benar sejak dini.',
    aspect: 'portrait',
    imageUrl: '/images/ku8-training.jpg',
    tag: 'Kids Clinic',
  },
  {
    id: 'gal-training-briefing',
    title: 'Coach Briefing & Tactical Huddle',
    category: 'Training Sessions',
    dateLabel: 'Sesi Malam • Bogor',
    caption: 'Arahan taktik langsung dari pelatih di tengah lapangan sebelum sesi drill dan scrimmage.',
    aspect: 'portrait',
    imageUrl: '/images/gal-training-briefing.jpg',
    tag: 'Tactical Briefing',
  },
  {
    id: 'gal-scrimmage-gor',
    title: 'Indoor Court Scrimmage Session',
    category: 'Events',
    dateLabel: 'Sparring • Indoor GOR',
    caption: 'Sesi latih tanding di GOR untuk mengasah chemistry tim dan intensitas bermain.',
    aspect: 'portrait',
    imageUrl: '/images/gal-scrimmage-gor.jpg',
    tag: 'Scrimmage',
  },
  {
    id: 'gal-full-squad',
    title: 'Lycans Full Squad & Joint Practice',
    category: 'Events',
    dateLabel: 'Bogor • Community',
    caption: 'Foto bersama skuad Lycans, pengurus, dan mitra latih tanding usai sesi latihan bersama.',
    aspect: 'landscape',
    imageUrl: '/images/gal-full-squad.jpg',
    tag: 'Joint Practice',
  },
];

export interface KuShowcaseItem {
  id: 'ku-8-10' | 'ku-15-16' | 'ku-17-18';
  label: string;
  divisionName: string;
  quote: string;
  quoteAuthor: string;
  achievements: string[];
  photos: {
    id: string;
    title: string;
    caption: string;
    dateLabel: string;
    imageUrl?: string; // Ganti dengan foto asli KU terkait
  }[];
}

export const KU_SHOWCASE: KuShowcaseItem[] = [
  {
    id: 'ku-8-10',
    label: 'KU 8–10',
    divisionName: 'Kids & Foundations',
    quote: 'Di usia 8–10 tahun, kemenangan terbesar adalah teknik dasar yang benar dan keberanian mencoba di lapangan.',
    quoteAuthor: 'Tim Kepelatihan Lycans • Bogor',
    achievements: [
      'Pembentukan fondasi footwork, ball-handling, dan shooting form sejak dini',
      'Partisipasi aktif dalam festival basket usia dini & internal 3x3 mini games',
      'Progres koordinasi motorik dan kerja sama tim terpantau per kuartal',
    ],
    photos: [
      {
        id: 'ku8-1',
        title: 'Aksi Bermain KU 8–10',
        caption: 'Semangat pemain muda KU 8–10 dalam sesi game dan latihan kontrol bola.',
        dateLabel: 'KU 8–10 • Match & Drill',
        imageUrl: '/images/ku8-action.jpg',
      },
      {
        id: 'ku8-2',
        title: 'Latihan Dasar & Briefing Lapangan',
        caption: 'Pendampingan langsung oleh pelatih untuk membangun teknik dan rasa percaya diri.',
        dateLabel: 'KU 8–10 • Indoor Court',
        imageUrl: '/images/ku8-training.jpg',
      },
    ],
  },
  {
    id: 'ku-15-16',
    label: 'KU 15–16',
    divisionName: 'Youth Competitive',
    quote: 'Disiplin latihan di KU 15–16 adalah jembatan menuju kesiapan bertanding di level pelajar dan kejuaraan kota.',
    quoteAuthor: 'Coaching Staff Lycans • Bogor',
    achievements: [
      'Partisipasi aktif di Festival Garuda Acalapati 2026 (KU 15–16)',
      'Penerapan skema half-court offense, transition, dan rotasi team defense',
      'Pendampingan langsung dari Coach Ramadani Daniel & Coach Alka',
    ],
    photos: [
      {
        id: 'ku15-1',
        title: 'The Roster — Festival Garuda Acalapati 2026',
        caption: 'Skuad resmi KU 15–16 Lycans Basketball Club di Festival Garuda Acalapati 2026.',
        dateLabel: 'KU 15–16 • Garuda Acalapati 2026',
        imageUrl: '/images/ku15-roster-acalapati-2026.jpg',
      },
      {
        id: 'ku15-2',
        title: 'Aksi Lapangan KU 15–16',
        caption: 'Momen bertanding dan kekompakan pemain KU 15–16 di turnamen resmi.',
        dateLabel: 'KU 15–16 • Match Action',
        imageUrl: '/images/ku15-action-collage.jpg',
      },
    ],
  },
  {
    id: 'ku-17-18',
    label: 'KU 17–18',
    divisionName: 'Senior Youth / U-18',
    quote: 'Semua prestasi datang dari pembinaan yang tidak instan—konsistensi di setiap repetisi menentukan hasil akhir.',
    quoteAuthor: 'Pandu Putra Wijaya H.S. • Ketua Club',
    achievements: [
      'Runner Up — Ramadhan Cup 2026 (KU 17–18)',
      'Skuad kompetitif yang dibina langsung dengan standar taktikal dan conditioning tinggi',
      'Menjadi role model kedisiplinan bagi kelompok usia di bawahnya',
    ],
    photos: [
      {
        id: 'ku17-1',
        title: 'Runner Up Ramadhan Cup 2026',
        caption: 'Momen penyerahan piala dan medali Runner Up Ramadhan Cup 2026 untuk skuad KU 17–18.',
        dateLabel: 'KU 17–18 • Ramadhan Cup 2026',
        imageUrl: '/images/ku17-ramadhan-cup-2026.jpg',
      },
      {
        id: 'ku17-2',
        title: 'Skuad Resmi KU 17–18 & Tim Pelatih',
        caption: 'Kekompakan tim KU 17–18 bersama jajaran pelatih Lycans Basketball Club di lapangan.',
        dateLabel: 'KU 17–18 • Matchday',
        imageUrl: '/images/ku17-squad-2026.jpg',
      },
    ],
  },
];
