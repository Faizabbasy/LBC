import { CLUB_INFO } from '../data/club';

interface WolfEmblemProps {
  className?: string;
}

/**
 * Official Lycans Basketball Club Wolf Emblem.
 */
export function WolfEmblem({ className = 'h-10 w-10' }: WolfEmblemProps) {
  return (
    <img
      src={CLUB_INFO.logoUrl}
      alt="Lycans Basketball Club Official Logo"
      className={`object-contain ${className}`}
    />
  );
}
