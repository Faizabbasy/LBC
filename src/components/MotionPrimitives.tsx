import { useRef, type ReactNode } from 'react';
import { motion, useScroll, useSpring, useTransform } from 'framer-motion';

const EASE_ATHLETIC = [0.22, 1, 0.36, 1] as const;

export function ScrollProgressLine() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 28,
    restDelta: 0.001,
  });

  return (
    <motion.div
      style={{ scaleX }}
      className="fixed top-0 right-0 left-0 z-[60] h-[3px] origin-left bg-[#C81E2B]"
      aria-hidden="true"
    />
  );
}

interface EditorialRevealProps {
  children: ReactNode;
  className?: string;
  delay?: number;
  direction?: 'up' | 'left' | 'right' | 'none';
}

export function EditorialReveal({
  children,
  className = '',
  delay = 0,
  direction = 'up',
}: EditorialRevealProps) {
  const initialOffset =
    direction === 'up'
      ? { y: 28, x: 0 }
      : direction === 'left'
        ? { x: 32, y: 0 }
        : direction === 'right'
          ? { x: -32, y: 0 }
          : { x: 0, y: 0 };

  return (
    <motion.div
      initial={{ opacity: 0, ...initialOffset }}
      whileInView={{ opacity: 1, x: 0, y: 0 }}
      viewport={{ once: true, amount: 0.16 }}
      transition={{ duration: 0.65, delay, ease: EASE_ATHLETIC }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

interface SectionBandProps {
  children: ReactNode;
  className?: string;
  id?: string;
}

/**
 * Interactive section band that subtly scales and lifts into focus as the user scrolls.
 */
export function SectionBand({ children, className = '', id }: SectionBandProps) {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'start 0.65'],
  });

  const y = useTransform(scrollYProgress, [0, 1], [24, 0]);
  const opacity = useTransform(scrollYProgress, [0, 1], [0.65, 1]);

  return (
    <motion.section id={id} ref={ref} style={{ y, opacity }} className={className}>
      {children}
    </motion.section>
  );
}

interface CourtDividerProps {
  fromColor: string;
  toColor: string;
  flip?: boolean;
}

/**
 * Crisp diagonal court-line transition between white and cream sections.
 */
export function CourtDivider({ fromColor, toColor, flip = false }: CourtDividerProps) {
  return (
    <div
      className="relative h-10 w-full overflow-hidden sm:h-14"
      style={{ backgroundColor: fromColor }}
      aria-hidden="true"
    >
      <svg
        viewBox="0 0 1440 56"
        preserveAspectRatio="none"
        className="absolute inset-0 h-full w-full"
      >
        <polygon
          points={flip ? '0,56 1440,0 1440,56' : '0,0 1440,56 0,56'}
          fill={toColor}
        />
        <line
          x1="0"
          y1={flip ? '56' : '0'}
          x2="1440"
          y2={flip ? '0' : '56'}
          stroke="#C81E2B"
          strokeWidth="1.5"
          strokeOpacity="0.35"
        />
      </svg>
    </div>
  );
}

export function MarqueeTicker() {
  const items = [
    'LYCANS BASKETBALL CLUB',
    'SINCE 2023',
    'BOGOR, INDONESIA',
    'WHERE EVERYONE PLAYS & GROWS',
    'COMPETITIVE TRAINING WITH PERSONAL TOUCH',
    'ALL AGES WELCOME',
  ];

  return (
    <div className="overflow-hidden border-y border-black/[0.08] bg-[#FAF6F0] py-3.5 select-none">
      <div className="animate-marquee">
        {[0, 1].map((loopIndex) => (
          <div key={loopIndex} className="flex shrink-0 items-center">
            {items.map((text, idx) => (
              <div key={`${loopIndex}-${idx}`} className="flex items-center">
                <span className="font-display px-6 text-sm font-bold tracking-[0.2em] text-[#111317] uppercase sm:text-base">
                  {text}
                </span>
                <span className="h-1.5 w-1.5 rotate-45 bg-[#C81E2B]" aria-hidden="true" />
              </div>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}

export function PageTransition({ children }: { children: ReactNode }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -8 }}
      transition={{ duration: 0.35, ease: EASE_ATHLETIC }}
    >
      {children}
    </motion.div>
  );
}
