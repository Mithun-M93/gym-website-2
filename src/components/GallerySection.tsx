import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Expand, ChevronLeft, ChevronRight, X } from 'lucide-react';
import { BRAND_CONFIG, GALLERY_ITEMS, GalleryItem } from '../data/clubData';

const CATEGORIES: GalleryItem['category'][] = [
  'All',
  'Gym Interiors',
  'Training Equipment',
  'Personal Training',
  'Workout Sessions',
  'Group Fitness',
  'Fitness Events',
];

export default function GallerySection() {
  const [activeCategory, setActiveCategory] = useState<GalleryItem['category']>('All');
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const visibleItems =
    activeCategory === 'All'
      ? GALLERY_ITEMS
      : GALLERY_ITEMS.filter((item) => item.category === activeCategory);

  useEffect(() => {
    if (lightboxIndex === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLightboxIndex(null);
      if (e.key === 'ArrowRight') {
        setLightboxIndex((prev) =>
          prev === null ? null : (prev + 1) % visibleItems.length
        );
      }
      if (e.key === 'ArrowLeft') {
        setLightboxIndex((prev) =>
          prev === null ? null : (prev - 1 + visibleItems.length) % visibleItems.length
        );
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [lightboxIndex, visibleItems.length]);

  const activePhoto =
    lightboxIndex !== null && visibleItems[lightboxIndex]
      ? visibleItems[lightboxIndex]
      : null;

  return (
    <section id="gallery" className="bg-[#212121] text-white py-20 lg:py-28">
      <div className="mx-auto max-w-[1224px] px-4 lg:px-6">
        {/* Heading */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <div>
            <div className="mb-4 flex items-center gap-3">
              <span className="h-[4px] w-10 bg-[#40C42C]" />
              <span className="font-display text-[13px] tracking-[0.16em] text-[#8CFA7B] uppercase">
                Gym Gallery
              </span>
            </div>
            <h2 className="font-display text-[36px] sm:text-[48px] leading-[1.12] tracking-[-0.02em] text-white uppercase">
              INSIDE <span className="text-[#8CFA7B]">{BRAND_CONFIG.shortName}.</span>
            </h2>
          </div>

          <p className="max-w-[420px] font-light-ui text-[15px] leading-[1.55] text-[#F2F2F2]/80">
            Explore our interiors, equipment floor, personal coaching sessions, group workouts, and
            club events. Click any image to open the lightbox.
          </p>
        </div>

        {/* Category Filter Tabs */}
        <div className="flex flex-wrap gap-2 mb-8">
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => {
                setActiveCategory(cat);
                setLightboxIndex(null);
              }}
              className={`rounded-[8px] px-4 py-2 font-medium-ui text-[13px] transition-colors cursor-pointer ${
                activeCategory === cat
                  ? 'bg-[#40C42C] text-black font-semibold-ui'
                  : 'bg-[#141414] text-[#F2F2F2] border border-white/15 hover:border-[#5CFA44] hover:text-[#5CFA44]'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Gallery Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {visibleItems.map((item, idx) => (
            <motion.button
              key={item.id}
              type="button"
              layout
              initial={{ opacity: 0, scale: 0.98 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, amount: 0.1 }}
              transition={{ duration: 0.35, delay: idx * 0.04 }}
              onClick={() => setLightboxIndex(idx)}
              className="group relative aspect-[4/3] overflow-hidden rounded-[12px] bg-black text-left border border-white/10 hover:border-[#40C42C] cursor-pointer"
            >
              <img
                src={item.image}
                alt={item.title}
                className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-108"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/20 to-transparent opacity-80 group-hover:opacity-95 transition-opacity" />

              <div className="absolute top-3 right-3 flex h-8 w-8 items-center justify-center rounded-full bg-black/70 text-white opacity-0 group-hover:opacity-100 transition-opacity">
                <Expand className="h-4 w-4 text-[#8CFA7B]" />
              </div>

              <div className="absolute bottom-3.5 left-4 right-4">
                <span className="text-[11px] font-display uppercase tracking-wider text-[#8CFA7B]">
                  {item.category}
                </span>
                <h3 className="font-display text-[17px] text-white mt-0.5">{item.title}</h3>
              </div>
            </motion.button>
          ))}
        </div>
      </div>

      {/* Lightbox Modal */}
      <AnimatePresence>
        {activePhoto && lightboxIndex !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/92 p-4 backdrop-blur-md"
            onClick={() => setLightboxIndex(null)}
          >
            <button
              type="button"
              aria-label="Close lightbox"
              onClick={() => setLightboxIndex(null)}
              className="absolute top-5 right-5 z-20 flex h-11 w-11 items-center justify-center rounded-full bg-white/10 text-white hover:bg-[#40C42C] hover:text-black transition-colors cursor-pointer"
            >
              <X className="h-5 w-5" />
            </button>

            <button
              type="button"
              aria-label="Previous image"
              onClick={(e) => {
                e.stopPropagation();
                setLightboxIndex(
                  (lightboxIndex - 1 + visibleItems.length) % visibleItems.length
                );
              }}
              className="absolute left-3 sm:left-6 z-20 flex h-11 w-11 items-center justify-center rounded-full bg-white/10 text-white hover:bg-[#40C42C] hover:text-black transition-colors cursor-pointer"
            >
              <ChevronLeft className="h-6 w-6" />
            </button>

            <button
              type="button"
              aria-label="Next image"
              onClick={(e) => {
                e.stopPropagation();
                setLightboxIndex((lightboxIndex + 1) % visibleItems.length);
              }}
              className="absolute right-3 sm:right-6 z-20 flex h-11 w-11 items-center justify-center rounded-full bg-white/10 text-white hover:bg-[#40C42C] hover:text-black transition-colors cursor-pointer"
            >
              <ChevronRight className="h-6 w-6" />
            </button>

            <motion.div
              key={activePhoto.id}
              initial={{ opacity: 0, scale: 0.97 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.97 }}
              onClick={(e) => e.stopPropagation()}
              className="max-w-[960px] w-full overflow-hidden rounded-[12px] border border-white/15 bg-[#141414]"
            >
              <div className="max-h-[72vh] w-full overflow-hidden bg-black flex items-center justify-center">
                <img
                  src={activePhoto.image}
                  alt={activePhoto.title}
                  className="max-h-[72vh] w-full object-contain"
                />
              </div>
              <div className="p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-t border-white/10">
                <div>
                  <span className="text-[11px] font-display uppercase tracking-wider text-[#8CFA7B]">
                    {activePhoto.category}
                  </span>
                  <h3 className="font-display text-[20px] text-white">
                    {activePhoto.title}
                  </h3>
                  <p className="text-[14px] text-[#A3A3A3] mt-0.5">{activePhoto.caption}</p>
                </div>
                <span className="text-[13px] font-medium-ui text-[#A3A3A3] shrink-0">
                  {lightboxIndex + 1} / {visibleItems.length}
                </span>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
