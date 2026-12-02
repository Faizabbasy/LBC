export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export const TRIAL_FAQ: FaqItem[] = [
  {
    id: 'faq-trial-rules',
    question: 'Bagaimana aturan ikut sesi Trial di Lycans Basketball Club?',
    answer:
      'Calon anggota dapat mengikuti 1x sesi trial untuk mengenal metode latihan, atmosfer tim, dan penempatan kelompok usia/kemampuan. Silakan isi formulir trial di halaman ini untuk konfirmasi jadwal bersama tim manajemen.',
  },
  {
    id: 'faq-attire',
    question: 'Perlengkapan apa yang wajib dibawa saat latihan atau trial?',
    answer:
      'Wajib menggunakan sepatu basket (non-marking/indoor-outdoor yang layak), pakaian olahraga yang nyaman, handuk kecil, serta botol minum pribadi. Jika memiliki bola basket pribadi, diperbolehkan untuk dibawa.',
  },
  {
    id: 'faq-age-experience',
    question: 'Apakah pemula tanpa pengalaman basket bisa bergabung?',
    answer:
      'Bisa. Sesuai tagline kami "Where Everyone Plays & Grows", program kami terbuka untuk semua usia dan level—mulai dari pemula yang baru belajar teknik dasar hingga pemain yang bersiap menghadapi kompetisi.',
  },
  {
    id: 'faq-membership',
    question: 'Bagaimana sistem keanggotaan bulanan (monthly membership)?',
    answer:
      'Setelah sesi trial, informasi paket iuran bulanan, jadwal rutin sesuai divisi usia, dan prosedur registrasi anggota akan dijelaskan secara transparan oleh bagian Management (Sabrina Rahmati) melalui WhatsApp resmi klub.',
  },
];
