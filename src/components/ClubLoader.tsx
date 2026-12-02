import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { CLUB_INFO } from '../data/club';

export function ClubLoader() {
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const timer = window.setTimeout(() => {
      setVisible(false);
    }, 1050);

    return () => window.clearTimeout(timer);
  }, []);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          key="lycans-preloader"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.45, ease: [0.22, 1, 0.36, 1] } }}
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-white px-6"
          aria-label="Loading Lycans Basketball Club"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.88 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            className="flex flex-col items-center text-center"
          >
            <motion.img
              src={CLUB_INFO.logoUrl}
              alt="Lycans Basketball Club"
              animate={{ scale: [1, 1.04, 1] }}
              transition={{ duration: 1.2, repeat: Infinity, ease: 'easeInOut' }}
              className="h-28 w-28 object-contain sm:h-32 sm:w-32"
            />
            <p className="font-hero mt-3 text-2xl font-bold tracking-[0.14em] text-[#111317] uppercase">
              {CLUB_INFO.shortName}
            </p>
            <p className="mt-1 text-xs font-semibold tracking-[0.2em] text-[#555B68] uppercase">
              Bogor • {CLUB_INFO.sinceLabel}
            </p>

            {/* Minimal Progress Bar */}
            <div className="mt-5 h-[3px] w-36 overflow-hidden rounded-full bg-[#FAF6F0]">
              <motion.div
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{ duration: 0.95, ease: [0.22, 1, 0.36, 1] }}
                className="h-full w-full origin-left bg-[#C81E2B]"
              />
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
