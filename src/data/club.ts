export interface Supporter {
  id: string;
  name: string;
  role: string;
  description: string;
}

export const SITE_URL = 'https://lbc-psi-bay.vercel.app';

export const CLUB_INFO = {
  name: 'LYCANS BASKETBALL CLUB',
  shortName: 'LYCANS BASKETBALL CLUB',
  city: 'Bogor, Indonesia',
  establishedYear: '2023',
  sinceLabel: 'Since 2023',
  logoUrl: '/images/lycans-logo.png',
  tagline: 'Where Everyone Plays & Grows',
  subTagline: 'Competitive training with personal touch.',
  whatsappDisplay: '0822-9934-9587',
  whatsappNumber: '6282299349587',
  instagramHandle: '@lycans.basketballbgr',
  instagramUrl: 'https://instagram.com/lycans.basketballbgr',
  chairQuote: {
    quote: 'Semua prestasi datang dari pembinaan yang tidak instan.',
    author: 'Pandu Putra Wijaya H.S.',
    role: 'Ketua Club, Lycans Basketball Club',
  },
  philosophyPoints: [
    {
      label: '01 / FOUNDATIONS FIRST',
      title: 'Pembinaan Bertahap & Terukur',
      description:
        'Setiap pemain membangun teknik dasar yang kokoh—footwork, ball-handling, shooting mechanics, dan defensive stance—sebelum masuk ke skema kompleks.',
    },
    {
      label: '02 / PERSONAL TOUCH',
      title: 'Perhatian Personal di Lapangan',
      description:
        'Rasio pelatih dan pemain dijaga agar setiap atlet mendapat koreksi langsung, umpan balik spesifik, dan ritme perkembangan yang sesuai usianya.',
    },
    {
      label: '03 / COMPETITIVE HABITS',
      title: 'Mentalitas & Disiplin Bermain',
      description:
        'Latihan dirancang menyerupai intensitas pertandingan nyata—melatih pengambilan keputusan cepat, komunikasi tim, dan sportivitas.',
    },
  ],
} as const;

export const SUPPORTERS: Supporter[] = [
  {
    id: 'x-pro-jersey',
    name: 'X-Pro Jersey',
    role: 'Official Apparel Partner',
    description: 'Mendukung kebutuhan jersey latihan dan tanding resmi Lycans Basketball Club.',
  },
  {
    id: 'revolt',
    name: 'Revolt',
    role: 'Club Supporter',
    description: 'Mitra pendukung aktivitas pembinaan dan kompetisi Lycans di Bogor.',
  },
];

export function buildWhatsAppUrl(message: string): string {
  return `https://wa.me/${CLUB_INFO.whatsappNumber}?text=${encodeURIComponent(message)}`;
}
