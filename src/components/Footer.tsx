import { Link } from 'react-router-dom';
import { MessageCircle, MapPin } from 'lucide-react';
import { WolfEmblem } from './WolfEmblem';
import { InstagramIcon } from './InstagramIcon';
import { CLUB_INFO, buildWhatsAppUrl } from '../data/club';

const CURRENT_YEAR = new Date().getFullYear();

export function Footer() {
  const defaultWaUrl = buildWhatsAppUrl(
    'Halo Admin Lycans Basketball Club, saya ingin menanyakan informasi program latihan dan trial.'
  );

  return (
    <footer className="border-t border-black/[0.08] bg-[#111317] text-[#F5F6F8]">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-12">
          {/* Club Brand */}
          <div className="md:col-span-5">
            <div className="flex items-center gap-3.5">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-white p-1">
                <WolfEmblem className="h-10 w-10" />
              </div>
              <div>
                <p className="font-display text-2xl font-extrabold tracking-wider text-white uppercase">
                  {CLUB_INFO.name}
                </p>
                <p className="text-xs font-semibold tracking-[0.16em] text-[#E85D1A] uppercase">
                  {CLUB_INFO.tagline} • {CLUB_INFO.sinceLabel}
                </p>
              </div>
            </div>
            <p className="mt-4 max-w-md text-sm leading-relaxed text-[#A1A7B3]">
              {CLUB_INFO.subTagline} Klub pembinaan bola basket di Bogor sejak {CLUB_INFO.establishedYear} untuk semua usia—mengutamakan teknik dasar yang benar, kedisiplinan, dan perhatian personal di lapangan.
            </p>
          </div>

          {/* Navigation */}
          <div className="md:col-span-3">
            <h3 className="font-display text-sm font-bold tracking-[0.16em] text-white uppercase">
              Navigasi
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-[#A1A7B3]">
              <li>
                <Link to="/" className="transition-colors hover:text-white">
                  Home
                </Link>
              </li>
              <li>
                <Link to="/programs" className="transition-colors hover:text-white">
                  Programs &amp; Schedule
                </Link>
              </li>
              <li>
                <Link to="/team" className="transition-colors hover:text-white">
                  Coaches &amp; Management
                </Link>
              </li>
              <li>
                <Link to="/gallery" className="transition-colors hover:text-white">
                  Achievements &amp; Gallery
                </Link>
              </li>
              <li>
                <Link to="/trial" className="transition-colors hover:text-white">
                  Book Trial
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div className="md:col-span-4">
            <h3 className="font-display text-sm font-bold tracking-[0.16em] text-white uppercase">
              Kontak &amp; Lokasi
            </h3>
            <ul className="mt-4 space-y-3 text-sm text-[#A1A7B3]">
              <li className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#E85D1A]" />
                <span>{CLUB_INFO.city}</span>
              </li>
              <li>
                <a
                  href={defaultWaUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2.5 transition-colors hover:text-white"
                >
                  <MessageCircle className="h-4 w-4 shrink-0 text-[#E11D2E]" />
                  <span>WhatsApp: {CLUB_INFO.whatsappDisplay}</span>
                </a>
              </li>
              <li>
                <a
                  href={CLUB_INFO.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2.5 transition-colors hover:text-white"
                >
                  <InstagramIcon className="h-4 w-4 shrink-0 text-[#A1A7B3]" />
                  <span>{CLUB_INFO.instagramHandle}</span>
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-4 border-t border-white/10 pt-6 text-xs text-[#A1A7B3] sm:flex-row sm:items-center">
          <p>
            &copy; {CURRENT_YEAR} {CLUB_INFO.name}. {CLUB_INFO.sinceLabel}.
          </p>
          <p className="tracking-[0.14em] uppercase">Bogor • All Ages • Competitive Training</p>
        </div>
      </div>
    </footer>
  );
}
