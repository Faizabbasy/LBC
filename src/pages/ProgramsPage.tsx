import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Calendar, Clock, MapPin, Check, ArrowRight, ExternalLink } from 'lucide-react';
import { PROGRAMS, TRAINING_SCHEDULE, COURT_LOCATION } from '../data/programs';
import { SectionHeader } from '../components/SectionHeader';
import { PageSEO } from '../components/PageSEO';
import {
  CourtDivider,
  EditorialReveal,
  PageTransition,
  SectionBand,
} from '../components/MotionPrimitives';

export function ProgramsPage() {
  return (
    <PageTransition>
      <PageSEO
        title="Program Latihan & Jadwal Basket Bogor | Lycans Basketball Club"
        description="Lihat program latihan basket untuk Kids & Foundations (6–10 tahun), Youth KU 12–16, hingga KU 17–18 serta jadwal mingguan Lycans Basketball Club di Bogor."
        path="/programs"
        imagePath="/images/ku8-training.jpg"
      />
      <div className="bg-white text-[#111317]">
        {/* Page Header — Warm Cream */}
        <section className="bg-[#FAF6F0]">
          <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8">
            <SectionHeader
              as="h1"
              eyebrow="Programs & Schedule • Since 2023"
              title="Kurikulum Terstruktur untuk Semua Usia"
              description="Dari pengenalan gerak dasar hingga persiapan kompetisi, setiap program dirancang untuk membangun fundamental, game IQ, dan kepercayaan diri dengan perhatian personal dari tim pelatih."
            />
          </div>
        </section>

        <CourtDivider fromColor="#FAF6F0" toColor="#FFFFFF" flip />

        {/* Age / Skill Divisions — White */}
        <SectionBand className="bg-white">
          <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
            <div className="space-y-6">
              {PROGRAMS.map((division, idx) => (
                <EditorialReveal key={division.id} delay={idx * 0.08}>
                  <motion.article
                    whileHover={{ y: -3 }}
                    transition={{ type: 'spring', stiffness: 280, damping: 24 }}
                    className="grid gap-8 rounded-2xl border border-black/[0.1] bg-[#FAF6F0] p-6 sm:p-8 lg:grid-cols-12"
                  >
                    <div className="lg:col-span-5">
                      <div className="flex items-center gap-3">
                        <span className="rounded-lg bg-[#C81E2B] px-3 py-1 text-xs font-bold tracking-[0.14em] text-white uppercase">
                          {division.code}
                        </span>
                        <span className="text-xs font-bold tracking-wider text-[#E85D1A] uppercase">
                          {division.ageRange}
                        </span>
                      </div>

                      <h2 className="font-display mt-4 text-3xl font-extrabold tracking-wide text-[#111317] uppercase">
                        {division.name}
                      </h2>
                      <p className="mt-1 text-xs font-semibold tracking-[0.14em] text-[#555B68] uppercase">
                        {division.level}
                      </p>
                      <p className="mt-4 text-sm leading-relaxed text-[#555B68]">
                        {division.summary}
                      </p>
                      <p className="mt-5 border-t border-black/[0.08] pt-4 text-xs font-semibold text-[#111317]">
                        {division.sessionFormat}
                      </p>
                    </div>

                    <div className="border-t border-black/[0.08] pt-6 lg:col-span-7 lg:border-t-0 lg:border-l lg:pt-0 lg:pl-8">
                      <h3 className="font-display text-sm font-bold tracking-[0.16em] text-[#111317] uppercase">
                        Fokus Materi Latihan
                      </h3>
                      <ul className="mt-4 grid gap-3 sm:grid-cols-2">
                        {division.focusAreas.map((item) => (
                          <li
                            key={item}
                            className="flex items-start gap-2.5 rounded-xl border border-black/[0.08] bg-white p-3.5 text-sm text-[#555B68]"
                          >
                            <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#C81E2B]" />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>

                      <div className="mt-6 flex justify-end">
                        <Link
                          to="/trial"
                          className="inline-flex items-center gap-2 text-xs font-bold tracking-[0.14em] text-[#111317] uppercase transition-colors hover:text-[#C81E2B]"
                        >
                          Daftar Trial Divisi Ini
                          <ArrowRight className="h-4 w-4" />
                        </Link>
                      </div>
                    </div>
                  </motion.article>
                </EditorialReveal>
              ))}
            </div>
          </div>
        </SectionBand>

        <CourtDivider fromColor="#FFFFFF" toColor="#F3ECE1" />

        {/* Weekly Schedule & Court Location — Sand Cream */}
        <SectionBand className="bg-[#F3ECE1]">
          <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
            <div className="grid gap-10 lg:grid-cols-12">
              {/* Schedule Table */}
              <div className="lg:col-span-8">
                <SectionHeader
                  eyebrow="Weekly Training Schedule"
                  title="Jadwal Latihan Mingguan"
                  description="Jadwal reguler di Bogor. Konfirmasikan kehadiran trial Anda terlebih dahulu melalui formulir atau WhatsApp resmi."
                />

                <EditorialReveal delay={0.1}>
                  <div className="mt-8 overflow-hidden rounded-2xl border border-black/[0.1] bg-white">
                    <div className="hidden grid-cols-12 border-b border-black/[0.1] bg-[#FAF6F0] px-5 py-3.5 text-xs font-bold tracking-[0.14em] text-[#555B68] uppercase sm:grid">
                      <div className="col-span-3">Hari &amp; Waktu</div>
                      <div className="col-span-4">Divisi</div>
                      <div className="col-span-5">Fokus Sesi</div>
                    </div>

                    <div className="divide-y divide-black/[0.08]">
                      {TRAINING_SCHEDULE.map((slot) => (
                        <motion.div
                          key={slot.id}
                          whileHover={{ backgroundColor: '#FAF6F0' }}
                          transition={{ duration: 0.15 }}
                          className="grid gap-2 px-5 py-4 sm:grid-cols-12 sm:items-center sm:gap-4"
                        >
                          <div className="sm:col-span-3">
                            <p className="flex items-center gap-2 text-sm font-bold text-[#111317]">
                              <Calendar className="h-3.5 w-3.5 text-[#C81E2B]" />
                              {slot.day}
                            </p>
                            <p className="mt-0.5 flex items-center gap-2 text-xs text-[#555B68]">
                              <Clock className="h-3.5 w-3.5 text-[#555B68]" />
                              {slot.time}
                            </p>
                          </div>
                          <div className="sm:col-span-4">
                            <span className="inline-block rounded-lg border border-black/[0.1] bg-[#FAF6F0] px-2.5 py-1 text-xs font-semibold text-[#111317]">
                              {slot.division}
                            </span>
                          </div>
                          <div className="text-sm text-[#555B68] sm:col-span-5">{slot.focus}</div>
                        </motion.div>
                      ))}
                    </div>
                  </div>
                </EditorialReveal>
              </div>

              {/* Bogor Court Location Block */}
              <div className="lg:col-span-4">
                <EditorialReveal delay={0.15}>
                  <div className="flex h-full flex-col justify-between rounded-2xl border border-black/[0.1] bg-white p-6">
                    <div>
                      <p className="text-xs font-bold tracking-[0.18em] text-[#C81E2B] uppercase">
                        Court Location
                      </p>
                      <h3 className="font-display mt-2 text-2xl font-extrabold tracking-wide text-[#111317] uppercase">
                        {COURT_LOCATION.venueName}
                      </h3>

                      <div className="mt-5 flex items-start gap-3 text-sm text-[#555B68]">
                        <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#C81E2B]" />
                        <p className="leading-relaxed">{COURT_LOCATION.addressPlaceholder}</p>
                      </div>

                      {/* Clean Map Placeholder */}
                      <div className="mt-6 flex aspect-[16/10] flex-col items-center justify-center rounded-xl border border-black/[0.1] bg-[#FAF6F0] p-4 text-center">
                        <MapPin className="h-6 w-6 text-[#C81E2B]" />
                        <p className="font-display mt-2 text-lg font-bold tracking-wider text-[#111317] uppercase">
                          {COURT_LOCATION.cityRegion}
                        </p>
                        <p className="mt-1 text-xs text-[#555B68]">
                          Lokasi lapangan &amp; pin Google Maps dibagikan saat konfirmasi trial.
                        </p>
                      </div>

                      <p className="mt-4 text-xs leading-relaxed text-[#555B68]">
                        {COURT_LOCATION.notes}
                      </p>
                    </div>

                    <div className="mt-6 flex flex-col gap-3 border-t border-black/[0.08] pt-5">
                      <Link
                        to="/trial"
                        className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#C81E2B] px-5 py-3 text-xs font-bold tracking-[0.14em] text-white uppercase transition-colors hover:bg-[#A81622]"
                      >
                        Book Trial Session
                        <ArrowRight className="h-4 w-4" />
                      </Link>
                      <a
                        href={COURT_LOCATION.googleMapsUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center justify-center gap-2 rounded-xl border border-black/[0.12] px-5 py-2.5 text-xs font-semibold tracking-[0.12em] text-[#555B68] uppercase transition-colors hover:border-black/30 hover:text-[#111317]"
                      >
                        Buka Peta Bogor
                        <ExternalLink className="h-3.5 w-3.5" />
                      </a>
                    </div>
                  </div>
                </EditorialReveal>
              </div>
            </div>
          </div>
        </SectionBand>
      </div>
    </PageTransition>
  );
}
