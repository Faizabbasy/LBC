import { NavLink, Link, useLocation } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowUpRight, Home, Calendar, Users, Images, MessageCircle } from 'lucide-react';
import { WolfEmblem } from './WolfEmblem';
import { CLUB_INFO } from '../data/club';

const DESKTOP_NAV_ITEMS = [
  { to: '/', label: 'Home', end: true },
  { to: '/programs', label: 'Programs' },
  { to: '/team', label: 'Coaches' },
  { to: '/gallery', label: 'Gallery' },
];

const MOBILE_BOTTOM_ITEMS = [
  { to: '/', label: 'Home', icon: Home, end: true },
  { to: '/programs', label: 'Programs', icon: Calendar },
  { to: '/team', label: 'Coaches', icon: Users },
  { to: '/gallery', label: 'Gallery', icon: Images },
  { to: '/trial', label: 'Trial', icon: MessageCircle },
];

export function Navbar() {
  const location = useLocation();
  const isTrialActive = location.pathname === '/trial';

  return (
    <>
      {/* Top Header — Minimal Brand Bar on Mobile, Full Editorial Bar on Desktop */}
      <header className="sticky top-0 z-50 border-b border-black/[0.08] bg-white/95 backdrop-blur-md">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3 sm:px-6 lg:px-8 lg:py-3.5">
          {/* Brand */}
          <Link to="/" className="group flex shrink-0 items-center gap-3 focus:outline-none">
            <WolfEmblem className="h-9 w-9 shrink-0 transition-transform duration-200 group-hover:scale-105 sm:h-11 sm:w-11" />
            <span className="hidden h-7 w-px bg-black/[0.12] sm:block" aria-hidden="true" />
            <div className="leading-none whitespace-nowrap">
              <span className="font-hero block text-xl leading-none font-bold tracking-[0.05em] text-[#111317] uppercase sm:text-2xl">
                {CLUB_INFO.shortName}
              </span>
              <span className="mt-0.5 block text-xs font-semibold tracking-[0.12em] text-[#555B68] uppercase">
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

          {/* Desktop CTA */}
          <div className="hidden shrink-0 items-center lg:flex">
            <Link
              to="/trial"
              className={[
                'inline-flex items-center gap-2 rounded-xl px-5 py-2.5 text-xs font-bold tracking-[0.12em] whitespace-nowrap uppercase transition-all duration-200',
                isTrialActive
                  ? 'bg-[#A81622] text-white'
                  : 'bg-[#C81E2B] text-white hover:bg-[#A81622]',
              ].join(' ')}
            >
              Book Trial
              <ArrowUpRight className="h-3.5 w-3.5 shrink-0" />
            </Link>
          </div>
        </div>
      </header>

      {/* Mobile App-Style Fixed Bottom Navigation */}
      <nav
        aria-label="Mobile bottom navigation"
        className="fixed inset-x-0 bottom-0 z-50 border-t border-black/[0.09] bg-white/95 pb-[env(safe-area-inset-bottom)] backdrop-blur-md lg:hidden"
      >
        <div className="mx-auto grid max-w-lg grid-cols-5">
          {MOBILE_BOTTOM_ITEMS.map((item) => {
            const Icon = item.icon;
            const isActive = item.end
              ? location.pathname === item.to
              : location.pathname.startsWith(item.to);

            return (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.end}
                className={[
                  'relative flex min-h-[58px] flex-col items-center justify-center gap-1 px-1 py-2 transition-colors duration-150',
                  isActive ? 'text-[#C81E2B]' : 'text-[#555B68] hover:text-[#111317]',
                ].join(' ')}
              >
                {isActive && (
                  <motion.span
                    layoutId="mobile-bottom-active"
                    transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                    className="absolute top-0 right-3 left-3 h-[2.5px] rounded-b-full bg-[#C81E2B]"
                  />
                )}
                <Icon className="h-5 w-5 shrink-0" strokeWidth={isActive ? 2.25 : 1.85} />
                <span className="text-xs leading-none font-bold tracking-tight whitespace-nowrap">
                  {item.label}
                </span>
              </NavLink>
            );
          })}
        </div>
      </nav>
    </>
  );
}
