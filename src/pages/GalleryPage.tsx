import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Camera, Award } from 'lucide-react';
import {
  GALLERY_CATEGORIES,
  GALLERY_ITEMS,
  type GalleryCategory,
  type GalleryItem,
} from '../data/gallery';
import { SectionHeader } from '../components/SectionHeader';
import { PageSEO } from '../components/PageSEO';
import { CourtDivider, PageTransition } from '../components/MotionPrimitives';

const ASPECT_CLASS: Record<GalleryItem['aspect'], string> = {
  landscape: 'aspect-[16/10]',
  square: 'aspect-square',
  portrait: 'aspect-[4/5]',
};

export function GalleryPage() {
  const [activeCategory, setActiveCategory] = useState<GalleryCategory>('All');

  const filteredItems =
    activeCategory === 'All'
      ? GALLERY_ITEMS
      : GALLERY_ITEMS.filter((item) => item.category === activeCategory);

  return (
    <PageTransition>
      <PageSEO
        title="Prestasi & Galeri Latihan | Lycans Basketball Club Bogor"
        description="Dokumentasi turnamen, sesi latihan, pencapaian KU 8–10, KU 15–16, hingga Runner Up Ramadhan Cup 2026 KU 17–18 bersama Lycans Basketball Club Bogor."
        path="/gallery"
        imagePath="/images/ku17-ramadhan-cup-2026.jpg"
      />
      <div className="bg-white text-[#111317]">
        {/* Header — Warm Cream */}
        <section className="bg-[#FAF6F0]">
          <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8">
            <SectionHeader
              as="h1"
              eyebrow="Achievements & Gallery • Since 2023"
              title="Arsip Lapangan & Momen Klub"
              description="Dokumentasi sesi latihan, partisipasi turnamen, sorotan pemain, dan agenda komunitas Lycans Basketball Club di Bogor."
            />

            {/* Filter Tabs with spring-animated pill */}
            <div
              role="tablist"
              aria-label="Filter gallery by category"
              className="mt-8 flex flex-wrap gap-2"
            >
              {GALLERY_CATEGORIES.map((category) => {
                const isSelected = activeCategory === category;
                return (
                  <button
                    key={category}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    onClick={() => setActiveCategory(category)}
                    className={[
                      'relative overflow-hidden rounded-full border px-4 py-2 text-xs font-bold tracking-[0.14em] uppercase transition-colors duration-150',
                      isSelected
                        ? 'border-[#C81E2B] text-white'
                        : 'border-black/[0.1] bg-white text-[#555B68] hover:border-black/30 hover:text-[#111317]',
                    ].join(' ')}
                  >
                    {isSelected && (
                      <motion.span
                        layoutId="gallery-filter-pill"
                        transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                        className="absolute inset-0 rounded-full bg-[#C81E2B]"
                      />
                    )}
                    <span className="relative z-10">{category}</span>
                  </button>
                );
              })}
            </div>
          </div>
        </section>

        <CourtDivider fromColor="#FAF6F0" toColor="#FFFFFF" flip />

        {/* Gallery Grid — White */}
        <section className="bg-white">
          <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
            <motion.div layout className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              <AnimatePresence mode="popLayout">
                {filteredItems.map((item) => (
                  <motion.article
                    key={item.id}
                    layout
                    initial={{ opacity: 0, scale: 0.96 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.96 }}
                    transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                    whileHover={{ y: -4 }}
                    className="flex flex-col overflow-hidden rounded-2xl border border-black/[0.1] bg-[#FAF6F0]"
                  >
                    <div
                      className={[
                        'relative overflow-hidden border-b border-black/[0.1] bg-[#F3ECE1]',
                        ASPECT_CLASS[item.aspect],
                      ].join(' ')}
                    >
                      {item.imageUrl ? (
                        <img
                          src={item.imageUrl}
                          alt={`${item.title} — ${item.category} Lycans Basketball Club Bogor`}
                          onError={(e) => {
                            e.currentTarget.style.display = 'none';
                          }}
                          className="h-full w-full object-cover"
                        />
                      ) : (
                        <div className="flex h-full w-full flex-col items-center justify-center p-6 text-center">
                          <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-black/[0.12] bg-white">
                            {item.category === 'Tournaments' ? (
                              <Award className="h-5 w-5 text-[#C81E2B]" />
                            ) : (
                              <Camera className="h-5 w-5 text-[#555B68]" />
                            )}
                          </div>
                          <p className="mt-3 text-xs font-bold tracking-[0.14em] text-[#111317] uppercase">
                            {item.tag ?? item.category}
                          </p>
                          <p className="mt-1 text-xs text-[#555B68]">
                            Slot foto dokumentasi ({item.aspect})
                          </p>
                        </div>
                      )}
                    </div>

                    <div className="flex flex-1 flex-col justify-between p-5">
                      <div>
                        <div className="flex items-center justify-between gap-2 text-xs font-bold tracking-[0.14em] uppercase">
                          <span className="text-[#C81E2B]">{item.category}</span>
                          <span className="text-[#555B68]">{item.dateLabel}</span>
                        </div>
                        <h2 className="font-display mt-2 text-2xl font-bold tracking-wide text-[#111317] uppercase">
                          {item.title}
                        </h2>
                        <p className="mt-2 text-sm leading-relaxed text-[#555B68]">
                          {item.caption}
                        </p>
                      </div>
                    </div>
                  </motion.article>
                ))}
              </AnimatePresence>
            </motion.div>
          </div>
        </section>
      </div>
    </PageTransition>
  );
}
