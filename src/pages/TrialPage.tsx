import { useState, type FormEvent } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { MessageCircle, ChevronDown, CheckCircle2, AlertCircle } from 'lucide-react';
import { CLUB_INFO, buildWhatsAppUrl } from '../data/club';
import { TRIAL_FAQ } from '../data/faq';
import { SectionHeader } from '../components/SectionHeader';
import { PageSEO } from '../components/PageSEO';
import { InstagramIcon } from '../components/InstagramIcon';
import {
  CourtDivider,
  EditorialReveal,
  PageTransition,
} from '../components/MotionPrimitives';

const AGE_CATEGORIES = [
  'Kids & Foundations (6–10 Tahun)',
  'Youth / KU 12 – KU 14',
  'Youth / KU 16',
  'KU 17–18',
];

const EXPERIENCE_LEVELS = [
  'Pemula (Baru mulai / ingin belajar dasar)',
  'Menengah (Pernah ikut ekstrakurikuler / latihan rutin)',
  'Kompetitif (Aktif bertanding / siap intensitas tinggi)',
];

const PREFERRED_SESSIONS = [
  'Selasa (16.00 – 18.00 WIB • Youth KU 12 & 14)',
  'Kamis (16.30 – 18.30 WIB • Youth KU 16 & Teen)',
  'Sabtu Pagi (07.30 – 09.00 WIB • Kids & Foundations)',
  'Sabtu Pagi (09.00 – 11.00 WIB • Youth / KU Divisions)',
  'Minggu Pagi (08.00 – 10.00 WIB • KU 17–18)',
];

export function TrialPage() {
  const [playerName, setPlayerName] = useState('');
  const [ageCategory, setAgeCategory] = useState(AGE_CATEGORIES[1]);
  const [experience, setExperience] = useState(EXPERIENCE_LEVELS[0]);
  const [preferredSession, setPreferredSession] = useState(PREFERRED_SESSIONS[0]);
  const [notes, setNotes] = useState('');
  const [error, setError] = useState('');
  const [submittedUrl, setSubmittedUrl] = useState('');
  const [openFaqId, setOpenFaqId] = useState<string | null>(TRIAL_FAQ[0]?.id ?? null);

  function buildTrialMessage(): string {
    const cleanName = playerName.trim();
    const cleanNotes = notes.trim();
    const lines = [
      'Halo Admin Lycans Basketball Club,',
      'Saya ingin mendaftar sesi Trial:',
      '',
      `• Nama Pemain: ${cleanName}`,
      `• Usia / Kategori: ${ageCategory}`,
      `• Pengalaman Basket: ${experience}`,
      `• Pilihan Hari / Sesi: ${preferredSession}`,
    ];
    if (cleanNotes) {
      lines.push(`• Catatan: ${cleanNotes}`);
    }
    lines.push('', 'Mohon konfirmasi jadwal dan detail lapangan di Bogor. Terima kasih!');
    return lines.join('\n');
  }

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    const trimmedName = playerName.trim();
    if (trimmedName.length < 2) {
      setError('Mohon masukkan nama lengkap pemain (minimal 2 karakter).');
      setSubmittedUrl('');
      return;
    }

    setError('');
    const waUrl = buildWhatsAppUrl(buildTrialMessage());
    setSubmittedUrl(waUrl);
    window.open(waUrl, '_blank', 'noopener,noreferrer');
  }

  return (
    <PageTransition>
      <PageSEO
        title="Daftar Trial Basket Bogor | Lycans Basketball Club"
        description="Jadwalkan sesi trial basket di Lycans Basketball Club Bogor untuk semua kelompok usia. Isi formulir singkat dan terhubung langsung ke WhatsApp resmi 0822-9934-9587."
        path="/trial"
        imagePath="/images/hero-players.jpg"
      />
      <div className="bg-white text-[#111317]">
        {/* Header — Warm Cream */}
        <section className="bg-[#FAF6F0]">
          <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8">
            <SectionHeader
              as="h1"
              eyebrow="Book Trial • Since 2023"
              title="Daftar Sesi Trial Lycans"
              description="Isi data singkat di bawah ini untuk memformat pesan pendaftaran otomatis ke WhatsApp resmi Lycans Basketball Club Bogor."
            />
          </div>
        </section>

        <CourtDivider fromColor="#FAF6F0" toColor="#FFFFFF" flip />

        {/* Form + Direct Channels — White */}
        <section className="bg-white">
          <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
            <div className="grid gap-10 lg:grid-cols-12">
              {/* Trial Form */}
              <div className="lg:col-span-7">
                <EditorialReveal>
                  <form
                    onSubmit={handleSubmit}
                    noValidate
                    className="rounded-2xl border border-black/[0.1] bg-[#FAF6F0] p-6 sm:p-8"
                  >
                    <h2 className="font-display text-2xl font-extrabold tracking-wide text-[#111317] uppercase">
                      Formulir Pendaftaran Trial
                    </h2>
                    <p className="mt-1 text-xs text-[#555B68]">
                      Data akan langsung diteruskan ke WhatsApp Management ({CLUB_INFO.whatsappDisplay}).
                    </p>

                    {error && (
                      <div
                        role="alert"
                        className="mt-5 flex items-center gap-2.5 rounded-xl border border-[#C81E2B]/40 bg-[#C81E2B]/10 px-4 py-3 text-xs font-semibold text-[#C81E2B]"
                      >
                        <AlertCircle className="h-4 w-4 shrink-0" />
                        <span>{error}</span>
                      </div>
                    )}

                    <div className="mt-6 space-y-5">
                      <div>
                        <label
                          htmlFor="playerName"
                          className="block text-xs font-bold tracking-[0.14em] text-[#111317] uppercase"
                        >
                          Nama Pemain <span className="text-[#C81E2B]">*</span>
                        </label>
                        <input
                          id="playerName"
                          type="text"
                          maxLength={80}
                          required
                          value={playerName}
                          onChange={(e) => setPlayerName(e.target.value)}
                          placeholder="Contoh: Rafi Pratama"
                          className="mt-2 w-full rounded-xl border border-black/[0.14] bg-white px-4 py-3 text-sm text-[#111317] placeholder-[#555B68]/60 focus:border-[#C81E2B] focus:outline-none"
                        />
                      </div>

                      <div>
                        <label
                          htmlFor="ageCategory"
                          className="block text-xs font-bold tracking-[0.14em] text-[#111317] uppercase"
                        >
                          Usia / Kategori
                        </label>
                        <select
                          id="ageCategory"
                          value={ageCategory}
                          onChange={(e) => setAgeCategory(e.target.value)}
                          className="mt-2 w-full rounded-xl border border-black/[0.14] bg-white px-4 py-3 text-sm text-[#111317] focus:border-[#C81E2B] focus:outline-none"
                        >
                          {AGE_CATEGORIES.map((cat) => (
                            <option key={cat} value={cat}>
                              {cat}
                            </option>
                          ))}
                        </select>
                      </div>

                      <div>
                        <label
                          htmlFor="experience"
                          className="block text-xs font-bold tracking-[0.14em] text-[#111317] uppercase"
                        >
                          Pengalaman Basket
                        </label>
                        <select
                          id="experience"
                          value={experience}
                          onChange={(e) => setExperience(e.target.value)}
                          className="mt-2 w-full rounded-xl border border-black/[0.14] bg-white px-4 py-3 text-sm text-[#111317] focus:border-[#C81E2B] focus:outline-none"
                        >
                          {EXPERIENCE_LEVELS.map((exp) => (
                            <option key={exp} value={exp}>
                              {exp}
                            </option>
                          ))}
                        </select>
                      </div>

                      <div>
                        <label
                          htmlFor="preferredSession"
                          className="block text-xs font-bold tracking-[0.14em] text-[#111317] uppercase"
                        >
                          Pilihan Hari / Sesi
                        </label>
                        <select
                          id="preferredSession"
                          value={preferredSession}
                          onChange={(e) => setPreferredSession(e.target.value)}
                          className="mt-2 w-full rounded-xl border border-black/[0.14] bg-white px-4 py-3 text-sm text-[#111317] focus:border-[#C81E2B] focus:outline-none"
                        >
                          {PREFERRED_SESSIONS.map((ses) => (
                            <option key={ses} value={ses}>
                              {ses}
                            </option>
                          ))}
                        </select>
                      </div>

                      <div>
                        <label
                          htmlFor="notes"
                          className="block text-xs font-bold tracking-[0.14em] text-[#111317] uppercase"
                        >
                          Catatan Tambahan (Opsional)
                        </label>
                        <textarea
                          id="notes"
                          rows={3}
                          maxLength={300}
                          value={notes}
                          onChange={(e) => setNotes(e.target.value)}
                          placeholder="Contoh: Usia tepat 13 tahun, posisi guard, atau pertanyaan khusus."
                          className="mt-2 w-full rounded-xl border border-black/[0.14] bg-white px-4 py-3 text-sm text-[#111317] placeholder-[#555B68]/60 focus:border-[#C81E2B] focus:outline-none"
                        />
                      </div>
                    </div>

                    <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:items-center">
                      <button
                        type="submit"
                        className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#C81E2B] px-6 py-3.5 text-xs font-bold tracking-[0.14em] text-white uppercase transition-all hover:-translate-y-0.5 hover:bg-[#A81622]"
                      >
                        <MessageCircle className="h-4 w-4" />
                        Kirim Pendaftaran via WhatsApp
                      </button>
                    </div>

                    {submittedUrl && (
                      <div className="mt-5 flex flex-col gap-2 rounded-xl border border-black/[0.1] bg-white p-4 text-xs text-[#555B68]">
                        <div className="flex items-center gap-2 font-bold text-[#111317]">
                          <CheckCircle2 className="h-4 w-4 text-[#C81E2B]" />
                          <span>Tautan WhatsApp siap dibuka.</span>
                        </div>
                        <p>
                          Jika tab WhatsApp tidak terbuka otomatis, klik{' '}
                          <a
                            href={submittedUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="font-bold text-[#C81E2B] underline"
                          >
                            tautan langsung ke WhatsApp Lycans
                          </a>
                          .
                        </p>
                      </div>
                    )}
                  </form>
                </EditorialReveal>
              </div>

              {/* Right Column: Official Channels & FAQ */}
              <div className="space-y-8 lg:col-span-5">
                {/* Direct Contact Box */}
                <EditorialReveal delay={0.1}>
                  <div className="rounded-2xl border border-black/[0.1] bg-[#FAF6F0] p-6">
                    <p className="text-xs font-bold tracking-[0.18em] text-[#C81E2B] uppercase">
                      Official Channels
                    </p>
                    <h2 className="font-display mt-2 text-2xl font-extrabold tracking-wide text-[#111317] uppercase">
                      Kontak Langsung Klub
                    </h2>
                    <div className="mt-5 space-y-3">
                      <a
                        href={buildWhatsAppUrl(
                          'Halo Admin Lycans Basketball Club, saya ingin bertanya tentang jadwal trial.'
                        )}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center justify-between rounded-xl border border-black/[0.1] bg-white p-4 transition-colors hover:border-[#C81E2B]"
                      >
                        <div className="flex items-center gap-3">
                          <MessageCircle className="h-5 w-5 text-[#C81E2B]" />
                          <div>
                            <p className="text-xs font-semibold tracking-wider text-[#555B68] uppercase">
                              WhatsApp Admin
                            </p>
                            <p className="text-sm font-bold text-[#111317]">
                              {CLUB_INFO.whatsappDisplay}
                            </p>
                          </div>
                        </div>
                        <span className="text-xs font-bold tracking-wider text-[#C81E2B] uppercase">
                          Chat
                        </span>
                      </a>

                      <a
                        href={CLUB_INFO.instagramUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center justify-between rounded-xl border border-black/[0.1] bg-white p-4 transition-colors hover:border-black/30"
                      >
                        <div className="flex items-center gap-3">
                          <InstagramIcon className="h-5 w-5 text-[#E85D1A]" />
                          <div>
                            <p className="text-xs font-semibold tracking-wider text-[#555B68] uppercase">
                              Instagram Resmi
                            </p>
                            <p className="text-sm font-bold text-[#111317]">
                              {CLUB_INFO.instagramHandle}
                            </p>
                          </div>
                        </div>
                        <span className="text-xs font-bold tracking-wider text-[#555B68] uppercase">
                          Follow
                        </span>
                      </a>
                    </div>
                  </div>
                </EditorialReveal>

                {/* FAQ Accordion */}
                <EditorialReveal delay={0.18}>
                  <div className="rounded-2xl border border-black/[0.1] bg-[#FAF6F0] p-6">
                    <p className="text-xs font-bold tracking-[0.18em] text-[#C81E2B] uppercase">
                      Frequently Asked Questions
                    </p>
                    <h2 className="font-display mt-2 text-2xl font-extrabold tracking-wide text-[#111317] uppercase">
                      Info Trial &amp; Keanggotaan
                    </h2>

                    <div className="mt-5 divide-y divide-black/[0.08] border-t border-black/[0.08]">
                      {TRIAL_FAQ.map((faq) => {
                        const isOpen = openFaqId === faq.id;
                        return (
                          <div key={faq.id} className="py-3.5">
                            <button
                              type="button"
                              aria-expanded={isOpen}
                              onClick={() => setOpenFaqId(isOpen ? null : faq.id)}
                              className="flex w-full items-center justify-between gap-4 text-left text-sm font-bold text-[#111317] transition-colors hover:text-[#C81E2B]"
                            >
                              <span>{faq.question}</span>
                              <ChevronDown
                                className={[
                                  'h-4 w-4 shrink-0 text-[#555B68] transition-transform duration-200',
                                  isOpen ? 'rotate-180 text-[#C81E2B]' : '',
                                ].join(' ')}
                              />
                            </button>
                            <AnimatePresence initial={false}>
                              {isOpen && (
                                <motion.p
                                  initial={{ opacity: 0, height: 0, marginTop: 0 }}
                                  animate={{ opacity: 1, height: 'auto', marginTop: 10 }}
                                  exit={{ opacity: 0, height: 0, marginTop: 0 }}
                                  transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
                                  className="overflow-hidden text-xs leading-relaxed text-[#555B68]"
                                >
                                  {faq.answer}
                                </motion.p>
                              )}
                            </AnimatePresence>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                </EditorialReveal>
              </div>
            </div>
          </div>
        </section>
      </div>
    </PageTransition>
  );
}
