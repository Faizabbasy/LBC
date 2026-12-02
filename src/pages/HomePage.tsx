import { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRight, ArrowUpRight, MessageCircle, Trophy, Camera } from 'lucide-react';
import { CLUB_INFO, SUPPORTERS, buildWhatsAppUrl } from '../data/club';
import { PROGRAMS } from '../data/programs';
import { KU_SHOWCASE } from '../data/gallery';
import { SectionHeader } from '../components/SectionHeader';
import { PageSEO } from '../components/PageSEO';
import {
  CourtDivider,
  EditorialReveal,
  MarqueeTicker,
  PageTransition,
  SectionBand,
} from '../components/MotionPrimitives';

export function HomePage() {
  const [activePillarIndex, setActivePillarIndex] = useState(0);
  const [activeKuId, setActiveKuId] = useState<(typeof KU_SHOWCASE)[number]['id']>('ku-8-10');
  const activeKu = KU_SHOWCASE.find((k) => k.id === activeKuId) ?? KU_SHOWCASE[0];

  const quickTrialWa = buildWhatsAppUrl(
    'Halo Admin Lycans Basketball Club, saya tertarik untuk mendaftar sesi Trial di Bogor. Mohon info jadwal yang tersedia.'
  );

  return (
    <PageTransition>
      <PageSEO
        title="Lycans Basketball Club Bogor | Klub & Akademi Basket All Ages"
        description="Lycans Basketball Club (Lycans BBL Club) Bogor — Klub dan akademi basket untuk semua usia sejak 2023. Where Everyone Plays & Grows: Competitive training with personal touch. Daftar trial sekarang!"
        path="/"
        imagePath="/images/hero-players.jpg"
      />
      <div className="bg-white text-[#111317]">
        {/* HERO SECTION — Full-bleed Players Collage + Centered Lycans Logo */}
        <section className="relative overflow-hidden bg-[#0D0E11]">
          {/* Background Players Collage */}
          <img
            src="/images/hero-players.jpg"
            alt="Kolase aksi pemain Lycans Basketball Club Bogor di lapangan basket"
            className="absolute inset-0 h-full w-full object-cover object-top"
          />

          {/* Subtle Dark Gradient Overlay */}
          <div
            aria-hidden="true"
            className="absolute inset-0"
            style={{
              background:
                'linear-gradient(to bottom, rgba(13,14,17,0.45) 0%, rgba(13,14,17,0.75) 65%, #0D0E11 100%)',
            }}
          />

          {/* Centered Focal Logo + Clean Typography */}
          <div className="relative mx-auto flex min-h-[72vh] max-w-5xl flex-col items-center justify-center px-4 py-12 text-center sm:min-h-[82vh] sm:px-6 sm:py-24 lg:px-8">
            <EditorialReveal delay={0.05}>
              <p className="text-xs font-bold tracking-[0.22em] text-[#F5F6F8]/90 uppercase">
                {CLUB_INFO.name} — {CLUB_INFO.sinceLabel}
              </p>
            </EditorialReveal>

            {/* Centered Wolf Shield Logo */}
            <EditorialReveal delay={0.12}>
              <motion.div
                whileHover={{ scale: 1.03 }}
                transition={{ type: 'spring', stiffness: 260, damping: 20 }}
                className="mt-6 flex justify-center"
              >
                <img
                  src={CLUB_INFO.logoUrl}
                  alt="Logo resmi Lycans Basketball Club Bogor"
                  className="h-auto w-[155px] sm:w-[205px] lg:w-[230px]"
                  style={{
                    filter: 'drop-shadow(0 12px 28px rgba(0,0,0,0.85))',
                  }}
                />
              </motion.div>
            </EditorialReveal>

            {/* Main Headline */}
            <EditorialReveal delay={0.18}>
              <h1
                className="font-hero mt-5 text-5xl leading-[0.98] font-extrabold tracking-[-0.01em] text-[#F5F6F8] uppercase sm:text-7xl lg:text-[5.25rem]"
                style={{ textShadow: '0 4px 20px rgba(0,0,0,0.65)' }}
              >
                WHERE EVERYONE <span className="text-[#E11D2E]">PLAYS</span> &amp; GROWS
              </h1>
            </EditorialReveal>

            {/* Subheadline */}
            <EditorialReveal delay={0.24}>
              <p className="mt-4 max-w-2xl text-base leading-relaxed text-[#F5F6F8]/90 sm:text-xl">
                Competitive training with personal touch —{' '}
                <span className="font-bold text-white">Bogor | All Ages</span>
              </p>
            </EditorialReveal>

            {/* CTAs */}
            <EditorialReveal delay={0.3}>
              <div className="mt-7 flex w-full max-w-sm flex-col items-stretch justify-center gap-3 sm:mt-8 sm:max-w-none sm:flex-row sm:flex-wrap sm:items-center sm:gap-4">
                <Link
                  to="/trial"
                  className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#C81E2B] px-7 py-3.5 text-xs font-bold tracking-[0.14em] text-white uppercase transition-all duration-150 hover:-translate-y-0.5 hover:bg-[#E11D2E]"
                >
                  Book Trial
                  <ArrowRight className="h-4 w-4" />
                </Link>

                <Link
                  to="/programs"
                  className="inline-flex items-center justify-center gap-2 rounded-xl border border-white/30 bg-[#0D0E11]/50 px-6 py-3.5 text-xs font-bold tracking-[0.14em] text-white uppercase transition-all duration-150 hover:-translate-y-0.5 hover:border-white hover:bg-[#0D0E11]/80"
                >
                  Explore Programs
                </Link>

                <a
                  href={quickTrialWa}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 px-3 py-2 text-xs font-bold tracking-[0.1em] text-[#F5F6F8]/85 uppercase transition-colors hover:text-white"
                >
                  <MessageCircle className="h-4 w-4 text-[#E85D1A]" />
                  WA {CLUB_INFO.whatsappDisplay}
                </a>
              </div>
            </EditorialReveal>
          </div>
        </section>

        {/* Interactive Marquee Ticker */}
        <MarqueeTicker />

        {/* Diagonal Court Transition: Dark Hero Edge -> Warm Cream */}
        <CourtDivider fromColor="#0D0E11" toColor="#FAF6F0" />

        {/* ACHIEVEMENTS & GALLERY PER KU (8-10, 15-16, 17-18) — First Section Below Hero */}
        <SectionBand className="bg-[#FAF6F0]">
          <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-24 lg:px-8">
            <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
              <SectionHeader
                eyebrow="Achievements & Gallery by Age Group"
                title="Jejak Pembinaan & Galeri Per KU"
                description="Sorotan kutipan, pencapaian latihan, dan dokumentasi lapangan dari kelompok umur 8–10, 15–16, hingga 17–18."
              />

              {/* Interactive KU Tabs */}
              <div
                role="tablist"
                aria-label="Filter highlights by KU"
                className="flex flex-wrap gap-2"
              >
                {KU_SHOWCASE.map((ku) => {
                  const isSelected = ku.id === activeKuId;
                  return (
                    <button
                      key={ku.id}
                      type="button"
                      role="tab"
                      aria-selected={isSelected}
                      onClick={() => setActiveKuId(ku.id)}
                      className={[
                        'relative overflow-hidden rounded-full border px-5 py-2.5 text-xs font-bold tracking-[0.14em] uppercase transition-colors duration-150',
                        isSelected
                          ? 'border-[#C81E2B] text-white'
                          : 'border-black/[0.1] bg-white text-[#555B68] hover:border-black/30 hover:text-[#111317]',
                      ].join(' ')}
                    >
                      {isSelected && (
                        <motion.span
                          layoutId="home-ku-tab"
                          transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                          className="absolute inset-0 rounded-full bg-[#C81E2B]"
                        />
                      )}
                      <span className="relative z-10">{ku.label}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            <AnimatePresence mode="wait">
              <motion.div
                key={activeKu.id}
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                className="mt-10 grid gap-8 lg:grid-cols-12"
              >
                {/* Left: Achievement Quote & Milestones */}
                <div className="flex flex-col justify-between rounded-2xl border border-black/[0.09] bg-white p-6 sm:p-8 lg:col-span-5">
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span className="rounded-lg bg-[#C81E2B] px-3 py-1 text-xs font-bold tracking-[0.14em] text-white uppercase">
                        {activeKu.label}
                      </span>
                      <span className="text-xs font-semibold tracking-wider text-[#E85D1A] uppercase">
                        {activeKu.divisionName}
                      </span>
                    </div>

                    <blockquote className="mt-5 border-l-3 border-[#C81E2B] pl-4">
                      <p className="font-display text-xl leading-snug font-bold text-[#111317] sm:text-2xl">
                        “{activeKu.quote}”
                      </p>
                      <footer className="mt-2 text-xs font-semibold text-[#555B68]">
                        — {activeKu.quoteAuthor}
                      </footer>
                    </blockquote>

                    <div className="mt-6 border-t border-black/[0.08] pt-5">
                      <div className="flex items-center gap-2 text-xs font-bold tracking-[0.15em] text-[#C81E2B] uppercase">
                        <Trophy className="h-4 w-4" />
                        <span>Highlight &amp; Pencapaian</span>
                      </div>
                      <ul className="mt-3.5 space-y-2.5">
                        {activeKu.achievements.map((ach) => (
                          <li
                            key={ach}
                            className="flex items-start gap-2.5 rounded-xl bg-[#FAF6F0] px-3.5 py-2.5 text-sm text-[#111317]"
                          >
                            <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#C81E2B]" />
                            <span>{ach}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  <div className="mt-6 border-t border-black/[0.08] pt-4">
                    <Link
                      to="/gallery"
                      className="inline-flex items-center gap-1.5 text-xs font-bold tracking-[0.14em] text-[#111317] uppercase transition-colors hover:text-[#C81E2B]"
                    >
                      Lihat Semua Galeri &amp; Prestasi
                      <ArrowRight className="h-3.5 w-3.5" />
                    </Link>
                  </div>
                </div>

                {/* Right: Gallery Slots for Selected KU */}
                <div className="grid gap-6 sm:grid-cols-2 lg:col-span-7">
                  {activeKu.photos.map((photo) => (
                    <motion.article
                      key={photo.id}
                      whileHover={{ y: -4 }}
                      transition={{ type: 'spring', stiffness: 300, damping: 24 }}
                      className="flex flex-col overflow-hidden rounded-2xl border border-black/[0.09] bg-white"
                    >
                      <div className="relative aspect-[4/3] overflow-hidden border-b border-black/[0.08] bg-[#F3ECE1]">
                        {photo.imageUrl ? (
                          <img
                            src={photo.imageUrl}
                            alt={`${photo.title} — Dokumentasi ${activeKu.label} Lycans Basketball Club Bogor`}
                            onError={(e) => {
                              e.currentTarget.style.display = 'none';
                            }}
                            className="h-full w-full object-cover"
                          />
                        ) : (
                          <div className="flex h-full w-full flex-col items-center justify-center p-6 text-center">
                            <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-black/[0.1] bg-white">
                              <Camera className="h-5 w-5 text-[#C81E2B]" />
                            </div>
                            <p className="mt-3 text-xs font-bold tracking-[0.14em] text-[#111317] uppercase">
                              {photo.dateLabel}
                            </p>
                            <p className="mt-1 text-xs text-[#555B68]">
                              Slot foto dokumentasi {activeKu.label}
                            </p>
                          </div>
                        )}
                      </div>

                      <div className="p-5">
                        <p className="text-xs font-bold tracking-[0.14em] text-[#E85D1A] uppercase">
                          {photo.dateLabel}
                        </p>
                        <h3 className="font-display mt-1.5 text-xl font-bold text-[#111317]">
                          {photo.title}
                        </h3>
                        <p className="mt-1.5 text-sm leading-relaxed text-[#555B68]">
                          {photo.caption}
                        </p>
                      </div>
                    </motion.article>
                  ))}
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </SectionBand>

        {/* Diagonal Court Transition: Warm Cream -> White */}
        <CourtDivider fromColor="#FAF6F0" toColor="#FFFFFF" flip />

        {/* PHILOSOPHY & CHAIR QUOTE — White Surface with Editorial Hairline Rows */}
        <SectionBand className="bg-white">
          <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-24 lg:px-8">
            <div className="grid gap-12 lg:grid-cols-12 lg:items-start">
              <div className="lg:col-span-5">
                <SectionHeader
                  eyebrow="Club Philosophy • Since 2023"
                  title="Pembinaan yang Disiplin & Berkelanjutan"
                  description="Kami percaya perkembangan atlet tidak lahir dari jalan pintas, melainkan dari latihan yang terukur, konsisten, dan pendampingan yang tepat."
                />

                {/* Featured Quote */}
                <EditorialReveal delay={0.15}>
                  <blockquote className="mt-8 rounded-2xl border border-black/[0.08] border-l-4 border-l-[#C81E2B] bg-[#FAF6F0] p-6">
                    <p className="font-hero text-3xl leading-[1.05] font-bold tracking-wide text-[#111317] uppercase sm:text-4xl">
                      “{CLUB_INFO.chairQuote.quote}”
                    </p>
                    <footer className="mt-4">
                      <p className="text-sm font-bold text-[#111317]">
                        {CLUB_INFO.chairQuote.author}
                      </p>
                      <p className="text-xs text-[#555B68]">{CLUB_INFO.chairQuote.role}</p>
                    </footer>
                  </blockquote>
                </EditorialReveal>
              </div>

              {/* Interactive Editorial Accordion List */}
              <div className="lg:col-span-7">
                <div className="divide-y divide-black/[0.1] border-y border-black/[0.1]">
                  {CLUB_INFO.philosophyPoints.map((point, index) => {
                    const isActive = activePillarIndex === index;
                    return (
                      <div key={point.label} className="py-5 sm:py-6">
                        <button
                          type="button"
                          onClick={() => setActivePillarIndex(index)}
                          className="flex w-full items-center justify-between gap-4 text-left"
                        >
                          <div>
                            <span className="text-xs font-bold tracking-[0.18em] text-[#C81E2B] uppercase">
                              {point.label}
                            </span>
                            <h3 className="font-display mt-1 text-2xl font-bold tracking-tight text-[#111317] sm:text-3xl">
                              {point.title}
                            </h3>
                          </div>
                          <span
                            className={[
                              'flex h-8 w-8 shrink-0 items-center justify-center rounded-full border text-xs font-bold transition-colors',
                              isActive
                                ? 'border-[#C81E2B] bg-[#C81E2B] text-white'
                                : 'border-black/15 bg-[#FAF6F0] text-[#555B68]',
                            ].join(' ')}
                          >
                            {index + 1}
                          </span>
                        </button>

                        <AnimatePresence initial={false}>
                          {isActive && (
                            <motion.p
                              initial={{ opacity: 0, height: 0, marginTop: 0 }}
                              animate={{ opacity: 1, height: 'auto', marginTop: 12 }}
                              exit={{ opacity: 0, height: 0, marginTop: 0 }}
                              transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                              className="overflow-hidden text-sm leading-relaxed text-[#555B68]"
                            >
                              {point.description}
                            </motion.p>
                          )}
                        </AnimatePresence>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>
        </SectionBand>

        {/* Diagonal Court Transition: White -> Warm Cream */}
        <CourtDivider fromColor="#FFFFFF" toColor="#FAF6F0" />

        {/* PROGRAM SNAPSHOT — Warm Cream Surface */}
        <SectionBand className="bg-[#FAF6F0]">
          <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-24 lg:px-8">
            <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
              <SectionHeader
                eyebrow="Training Divisions • All Ages"
                title="Program Latihan Berdasarkan Usia & Level"
                description="Setiap kelompok usia mendapatkan kurikulum yang relevan dengan tahap perkembangan fisik, teknik, dan pemahaman permainan."
              />
              <Link
                to="/programs"
                className="inline-flex shrink-0 items-center gap-2 rounded-xl border border-black/20 bg-white px-5 py-3 text-xs font-bold tracking-[0.14em] text-[#111317] uppercase transition-colors hover:border-[#C81E2B]"
              >
                Lihat Jadwal &amp; Detail
                <ArrowUpRight className="h-4 w-4" />
              </Link>
            </div>

            <div className="mt-10 grid gap-6 md:grid-cols-3">
              {PROGRAMS.map((program, idx) => (
                <EditorialReveal key={program.id} delay={idx * 0.08}>
                  <motion.article
                    whileHover={{ y: -5 }}
                    transition={{ type: 'spring', stiffness: 300, damping: 24 }}
                    className="flex h-full flex-col justify-between rounded-2xl border border-black/[0.09] bg-white p-6 transition-colors duration-150 hover:border-[#C81E2B]"
                  >
                    <div>
                      <div className="flex items-center justify-between border-b border-black/[0.08] pb-4">
                        <span className="font-hero text-2xl leading-none font-bold text-[#C81E2B] uppercase">
                          {program.code}
                        </span>
                        <span className="rounded-lg bg-[#FAF6F0] px-2.5 py-1 text-xs font-semibold text-[#111317]">
                          {program.ageRange}
                        </span>
                      </div>
                      <h3 className="font-display mt-5 text-2xl font-bold tracking-tight text-[#111317]">
                        {program.name}
                      </h3>
                      <p className="mt-1 text-xs font-semibold tracking-wider text-[#E85D1A] uppercase">
                        {program.level}
                      </p>
                      <p className="mt-4 text-sm leading-relaxed text-[#555B68]">
                        {program.summary}
                      </p>
                    </div>

                    <div className="mt-6 border-t border-black/[0.08] pt-4">
                      <Link
                        to="/programs"
                        className="inline-flex items-center gap-1.5 text-xs font-bold tracking-[0.14em] text-[#111317] uppercase transition-colors hover:text-[#C81E2B]"
                      >
                        Pelajari Program
                        <ArrowRight className="h-3.5 w-3.5" />
                      </Link>
                    </div>
                  </motion.article>
                </EditorialReveal>
              ))}
            </div>
          </div>
        </SectionBand>

        {/* Diagonal Court Transition: Warm Cream -> Sand Cream */}
        <CourtDivider fromColor="#FAF6F0" toColor="#F3ECE1" flip />

        {/* SUPPORTERS & PARTNERS STRIP — Sand Cream Surface (Clean Editorial Row) */}
        <SectionBand className="bg-[#F3ECE1]">
          <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
            <div className="grid items-center gap-8 lg:grid-cols-12">
              <div className="lg:col-span-4">
                <p className="text-xs font-bold tracking-[0.2em] text-[#C81E2B] uppercase">
                  Club Support &amp; Partners
                </p>
                <h2 className="font-display mt-2 text-2xl font-bold tracking-tight text-[#111317] sm:text-3xl">
                  Didukung Oleh Mitra Resmi
                </h2>
                <p className="mt-2 text-sm text-[#555B68]">
                  Kolaborasi yang memperkuat ekosistem pembinaan dan perlengkapan bertanding Lycans Basketball Club.
                </p>
              </div>

              <div className="grid gap-4 sm:grid-cols-2 lg:col-span-8">
                {SUPPORTERS.map((supporter, idx) => (
                  <EditorialReveal key={supporter.id} delay={idx * 0.1}>
                    <motion.div
                      whileHover={{ y: -3 }}
                      transition={{ type: 'spring', stiffness: 320, damping: 25 }}
                      className="rounded-2xl border border-black/[0.09] bg-white p-6"
                    >
                      <p className="text-xs font-bold tracking-[0.14em] text-[#E85D1A] uppercase">
                        {supporter.role}
                      </p>
                      <h3 className="font-hero mt-1 text-3xl leading-none font-bold tracking-wide text-[#111317] uppercase">
                        {supporter.name}
                      </h3>
                      <p className="mt-2 text-xs leading-relaxed text-[#555B68]">
                        {supporter.description}
                      </p>
                    </motion.div>
                  </EditorialReveal>
                ))}
              </div>
            </div>
          </div>
        </SectionBand>

        {/* FINAL TRIAL CTA — White Surface */}
        <section className="bg-white">
          <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
            <EditorialReveal>
              <div className="flex flex-col items-start justify-between gap-8 rounded-2xl border border-black/[0.09] bg-[#FAF6F0] p-8 sm:p-12 lg:flex-row lg:items-center">
                <div className="max-w-2xl">
                  <p className="text-xs font-bold tracking-[0.2em] text-[#C81E2B] uppercase">
                    Start Your Journey • {CLUB_INFO.sinceLabel}
                  </p>
                  <h2 className="font-hero mt-2 text-4xl leading-none font-bold tracking-wide text-[#111317] uppercase sm:text-5xl">
                    Siap Bergabung di Lapangan Bersama Lycans?
                  </h2>
                  <p className="mt-2 text-sm leading-relaxed text-[#555B68]">
                    Jadwalkan sesi trial Anda sekarang. Terbuka untuk semua usia dan level kemampuan di Bogor.
                  </p>
                </div>
                <Link
                  to="/trial"
                  className="inline-flex shrink-0 items-center gap-2 rounded-xl bg-[#C81E2B] px-7 py-4 text-xs font-bold tracking-[0.14em] text-white uppercase transition-all hover:-translate-y-0.5 hover:bg-[#A81622]"
                >
                  Book Trial Sekarang
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </EditorialReveal>
          </div>
        </section>
      </div>
    </PageTransition>
  );
}
