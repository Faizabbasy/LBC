import { useState } from 'react';
import { motion } from 'framer-motion';
import { Trophy, User, Info } from 'lucide-react';
import { LEADERSHIP_TEAM, COACHING_STAFF, type TeamMember } from '../data/team';
import { SectionHeader } from '../components/SectionHeader';
import { PageSEO } from '../components/PageSEO';
import {
  CourtDivider,
  EditorialReveal,
  PageTransition,
  SectionBand,
} from '../components/MotionPrimitives';

function MemberPortrait({ member }: { member: TeamMember }) {
  const [imgError, setImgError] = useState(false);

  if (member.photoUrl && !imgError) {
    return (
      <img
        src={member.photoUrl}
        alt={`${member.name} — ${member.role} Lycans Basketball Club Bogor`}
        onError={() => setImgError(true)}
        className="h-full w-full object-cover object-top"
      />
    );
  }

  return (
    <div className="flex h-full w-full flex-col items-center justify-center bg-[#F3ECE1] p-6 text-center">
      <div className="flex h-16 w-16 items-center justify-center rounded-xl border border-black/[0.14] bg-white">
        <span className="font-display text-2xl font-extrabold tracking-wider text-[#111317]">
          {member.initials}
        </span>
      </div>
      <div className="mt-3 flex items-center gap-1.5 text-xs font-bold tracking-[0.14em] text-[#555B68] uppercase">
        <User className="h-3.5 w-3.5 text-[#C81E2B]" />
        <span>Portrait Slot</span>
      </div>
    </div>
  );
}

export function TeamPage() {
  return (
    <PageTransition>
      <PageSEO
        title="Pelatih & Manajemen Klub | Lycans Basketball Club Bogor"
        description="Kenali jajaran kepemimpinan dan pelatih Lycans Basketball Club Bogor: Ketua Club Pandu Putra Wijaya H.S., Sabrina Rahmati, Coach Ramadani Daniel, dan Coach Alka."
        path="/team"
        imagePath="/images/team-pandu.jpg"
      />
      <div className="bg-white text-[#111317]">
        {/* Header — Warm Cream */}
        <section className="bg-[#FAF6F0]">
          <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8">
            <SectionHeader
              as="h1"
              eyebrow="Coaches & Management • Since 2023"
              title="Tim Manajemen & Kepelatihan"
              description="Lycans Basketball Club digerakkan oleh manajemen yang rapi dan jajaran pelatih berpengalaman di kompetisi daerah maupun regional."
            />
          </div>
        </section>

        <CourtDivider fromColor="#FAF6F0" toColor="#FFFFFF" flip />

        {/* Leadership & Management — White */}
        <SectionBand className="bg-white">
          <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
            <div className="flex items-center justify-between border-b border-black/[0.1] pb-4">
              <h2 className="font-display text-2xl font-extrabold tracking-wider text-[#111317] uppercase sm:text-3xl">
                Leadership &amp; Management
              </h2>
              <span className="text-xs font-bold tracking-[0.16em] text-[#C81E2B] uppercase">
                Club Governance
              </span>
            </div>

            <div className="mt-8 grid gap-6 md:grid-cols-2">
              {LEADERSHIP_TEAM.map((member, idx) => (
                <EditorialReveal key={member.id} delay={idx * 0.1}>
                  <motion.article
                    whileHover={{ y: -4 }}
                    transition={{ type: 'spring', stiffness: 280, damping: 24 }}
                    className="grid overflow-hidden rounded-2xl border border-black/[0.1] bg-[#FAF6F0] sm:grid-cols-12"
                  >
                    <div className="aspect-[4/5] border-b border-black/[0.1] sm:col-span-5 sm:border-r sm:border-b-0">
                      <MemberPortrait member={member} />
                    </div>

                    <div className="flex flex-col justify-between p-6 sm:col-span-7">
                      <div>
                        <span className="inline-block rounded-lg bg-[#C81E2B] px-2.5 py-1 text-xs font-bold tracking-[0.14em] text-white uppercase">
                          {member.role}
                        </span>
                        <h3 className="font-display mt-3 text-2xl font-extrabold tracking-wide text-[#111317] uppercase">
                          {member.name}
                        </h3>
                        <p className="mt-3 text-sm leading-relaxed text-[#555B68]">{member.bio}</p>
                      </div>

                      {member.quote && (
                        <blockquote className="mt-6 rounded-xl border border-black/[0.06] border-l-3 border-l-[#C81E2B] bg-white px-4 py-3 text-xs leading-relaxed font-semibold text-[#111317] italic">
                          “{member.quote}”
                        </blockquote>
                      )}
                    </div>
                  </motion.article>
                </EditorialReveal>
              ))}
            </div>
          </div>
        </SectionBand>

        <CourtDivider fromColor="#FFFFFF" toColor="#FAF6F0" />

        {/* Coaching Staff — Warm Cream */}
        <SectionBand className="bg-[#FAF6F0]">
          <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
            <div className="flex items-center justify-between border-b border-black/[0.1] pb-4">
              <h2 className="font-display text-2xl font-extrabold tracking-wider text-[#111317] uppercase sm:text-3xl">
                Coaching Staff
              </h2>
              <span className="text-xs font-bold tracking-[0.16em] text-[#C81E2B] uppercase">
                On-Court Mentors
              </span>
            </div>

            <div className="mt-8 grid gap-6 lg:grid-cols-2">
              {COACHING_STAFF.map((coach, idx) => (
                <EditorialReveal key={coach.id} delay={idx * 0.1}>
                  <motion.article
                    whileHover={{ y: -4 }}
                    transition={{ type: 'spring', stiffness: 280, damping: 24 }}
                    className="flex h-full flex-col overflow-hidden rounded-2xl border border-black/[0.1] bg-white"
                  >
                    <div className="grid border-b border-black/[0.1] sm:grid-cols-12">
                      <div className="aspect-[4/5] border-b border-black/[0.1] sm:col-span-5 sm:border-r sm:border-b-0">
                        <MemberPortrait member={coach} />
                      </div>
                      <div className="p-6 sm:col-span-7">
                        <span className="inline-block rounded-lg border border-[#C81E2B]/30 bg-[#C81E2B]/10 px-2.5 py-1 text-xs font-bold tracking-[0.14em] text-[#C81E2B] uppercase">
                          {coach.role}
                        </span>
                        <h3 className="font-display mt-3 text-3xl font-extrabold tracking-wide text-[#111317] uppercase">
                          {coach.name}
                        </h3>
                        <p className="mt-3 text-sm leading-relaxed text-[#555B68]">{coach.bio}</p>
                      </div>
                    </div>

                    {coach.achievements && coach.achievements.length > 0 && (
                      <div className="p-6">
                        <div className="flex items-center gap-2 text-xs font-bold tracking-[0.16em] text-[#C81E2B] uppercase">
                          <Trophy className="h-4 w-4" />
                          <span>Tournament Achievements</span>
                        </div>
                        <ul className="mt-4 space-y-2">
                          {coach.achievements.map((ach) => (
                            <li
                              key={ach}
                              className="flex items-start gap-2.5 rounded-xl border border-black/[0.06] bg-[#FAF6F0] px-3.5 py-2.5 text-sm font-medium text-[#111317]"
                            >
                              <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#C81E2B]" />
                              <span>{ach}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}
                  </motion.article>
                </EditorialReveal>
              ))}
            </div>

            {/* Extensible Roster Note */}
            <div className="mt-8 flex items-start gap-3 rounded-xl border border-black/[0.1] bg-white p-5 text-xs leading-relaxed text-[#555B68]">
              <Info className="mt-0.5 h-4 w-4 shrink-0 text-[#C81E2B]" />
              <p>
                Struktur roster ini bersifat modular—penambahan foto potret resmi serta anggota manajemen atau pelatih baru dapat dilakukan langsung melalui berkas data{' '}
                <code className="font-semibold text-[#111317]">src/data/team.ts</code>.
              </p>
            </div>
          </div>
        </SectionBand>
      </div>
    </PageTransition>
  );
}
