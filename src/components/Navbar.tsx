import { useState } from 'react';
import { NavLink, Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, ArrowUpRight } from 'lucide-react';
import { WolfEmblem } from './WolfEmblem';
import { CLUB_INFO } from '../data/club';

const DESKTOP_NAV_ITEMS = [
  { to: '/', label: 'Home', end: true },
  { to: '/programs', label: 'Programs' },
  { to: '/team', label: 'Coaches' },
  { to: '/gallery', label: 'Gallery' },
];

const MOBILE_NAV_ITEMS = [
  { to: '/', label: 'Home', end: true },
  { to: '/programs', label: 'Programs & Schedule' },
  { to: '/team', label: 'Coaches & Management' },
  { to: '/gallery', label: 'Achievements & Gallery' },
  { to: '/trial', label: 'Book Trial' },
];

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();
  const isTrialActive = location.pathname === '/trial';

  return (
    <header className="sticky top-0 z-50 border-b border-black/[0.08] bg-white/95 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-6 px-4 py-3.5 sm:px-6 lg:px-8">
        {/* Brand — Wolf Crest + Hairline Divider + Editorial Wordmark */}
        <Link
          to="/"
          onClick={() => setMobileOpen(false)}
          className="group flex shrink-0 items-center gap-3.5 focus:outline-none"
        >
          <WolfEmblem className="h-11 w-11 shrink-0 transition-transform duration-200 group-hover:scale-105" />
          <span className="hidden h-7 w-px bg-black/[0.12] sm:block" aria-hidden="true" />
          <div className="leading-none whitespace-nowrap">
            <span className="font-hero block text-2xl leading-none font-bold tracking-[0.06em] text-[#111317] uppercase">
              {CLUB_INFO.shortName}
            </span>
            <span className="mt-1 block text-xs font-semibold tracking-[0.14em] text-[#555B68] uppercase">
              Bogor • {CLUB_INFO.sinceLabel}
            </span>
          </div>
        </Link>

        {/* Desktop Nav — Clean Editorial Links with Crimson Underline Indicator */}
        <nav aria-label="Main navigation" className="hidden items-center gap-7 lg:flex">
          {DESKTOP_NAV_ITEMS.map((item) => {
            const isActive = item.end
              ? location.pathname === item.to
              : location.pathname.startsWith(item.to);

            return (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.end}
                className={[
                  'relative py-2 text-sm font-semibold tracking-[0.03em] whitespace-nowrap transition-colors duration-150',
                  isActive ? 'text-[#111317]' : 'text-[#555B68] hover:text-[#111317]',
                ].join(' ')}
              >
                {item.label}
                {isActive && (
                  <motion.span
                    layoutId="navbar-active-line"
                    transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                    className="absolute right-0 -bottom-0.5 left-0 h-[2px] rounded-full bg-[#C81E2B]"
                  />
                )}
              </NavLink>
            );
          })}
        </nav>

        {/* Desktop CTA + Mobile Toggle */}
        <div className="flex shrink-0 items-center gap-3">
          <Link
            to="/trial"
            className={[
              'hidden items-center gap-2 rounded-xl px-5 py-2.5 text-xs font-bold tracking-[0.12em] whitespace-nowrap uppercase transition-all duration-200 sm:inline-flex',
              isTrialActive
                ? 'bg-[#A81622] text-white'
                : 'bg-[#C81E2B] text-white hover:bg-[#A81622]',
            ].join(' ')}
          >
            Book Trial
            <ArrowUpRight className="h-3.5 w-3.5 shrink-0" />
          </Link>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-black/[0.12] bg-[#FAF6F0] text-[#111317] transition-colors hover:border-black/30 lg:hidden"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden border-t border-black/[0.08] bg-[#FAF6F0] lg:hidden"
          >
            <nav
              aria-label="Mobile navigation"
              className="mx-auto flex max-w-7xl flex-col px-4 py-3 sm:px-6"
            >
              {MOBILE_NAV_ITEMS.map((item) => (
                <NavLink
                  key={item.to}
                  to={item.to}
                  end={item.end}
                  onClick={() => setMobileOpen(false)}
                  className={({ isActive }) =>
                    [
                      'border-b border-black/[0.06] py-3.5 text-sm font-bold tracking-[0.08em] uppercase transition-colors last:border-b-0',
                      isActive ? 'text-[#C81E2B]' : 'text-[#555B68] hover:text-[#111317]',
                    ].join(' ')
                  }
                >
                  {item.label}
                </NavLink>
              ))}
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
