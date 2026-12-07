import { useCallback, useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { ChevronLeft, ChevronRight, Expand, X } from 'lucide-react';
import { GALLERY_ITEMS, GalleryCategory } from '../data/nomaData';
import { EditorialImage } from './EditorialImage';

const GALLERY_FILTERS: GalleryCategory[] = [
  'All',
  'Architecture',
  'Garden',
  'Culinary',
];

export function GallerySection() {
  const [filter, setFilter] = useState<GalleryCategory>('All');
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const prefersReducedMotion = useReducedMotion();

  const visibleItems =
    filter === 'All'
      ? GALLERY_ITEMS
      : GALLERY_ITEMS.filter((item) => item.category === filter);

  const openLightbox = (index: number) => {
    setLightboxIndex(index);
  };

  const closeLightbox = useCallback(() => {
    setLightboxIndex(null);
  }, []);

  const showPrev = useCallback(() => {
    setLightboxIndex((prev) => {
      if (prev === null) return null;
      return (prev - 1 + visibleItems.length) % visibleItems.length;
    });
  }, [visibleItems.length]);

  const showNext = useCallback(() => {
    setLightboxIndex((prev) => {
      if (prev === null) return null;
      return (prev + 1) % visibleItems.length;
    });
  }, [visibleItems.length]);

  useEffect(() => {
    if (lightboxIndex === null) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') closeLightbox();
      if (event.key === 'ArrowLeft') showPrev();
      if (event.key === 'ArrowRight') showNext();
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [lightboxIndex, closeLightbox, showPrev, showNext]);

  const activeLightboxItem =
    lightboxIndex !== null ? visibleItems[lightboxIndex] : null;

  return (
    <section
      id="gallery"
      aria-labelledby="gallery-heading"
      className="bg-[#F6F7F5] py-24 md:py-36"
    >
      <div className="mx-auto max-w-[1360px] px-6 md:px-10">
        {/* Header & Subtle Filter Bar */}
        <div className="flex flex-col justify-between gap-6 pb-12 md:flex-row md:items-end">
          <div>
            <p className="text-xs font-medium tracking-[0.22em] text-[#6D776F]">
              PHOTO GALLERY
            </p>
            <h2
              id="gallery-heading"
              className="mt-4 font-editorial text-[clamp(2.35rem,4.2vw,3.85rem)] font-normal leading-[1.06] tracking-[-0.015em] text-[#171C18]"
            >
              Light, Stone &amp;
              <br />
              <span className="italic">Living Foliage.</span>
            </h2>
          </div>

          <div
            role="group"
            aria-label="Filter gallery photographs"
            className="flex flex-wrap items-center gap-2"
          >
            {GALLERY_FILTERS.map((cat) => {
              const isActive = filter === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => {
                    setFilter(cat);
                    setLightboxIndex(null);
                  }}
                  className={`cursor-pointer px-4 py-2 text-[13px] font-medium tracking-[0.03em] whitespace-nowrap shrink-0 transition-colors duration-200 ${
                    isActive
                      ? 'bg-[#243E2C] text-[#FCFDFB]'
                      : 'text-[#4C564E] hover:bg-[#ECEFE9] hover:text-[#171C18]'
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>
        </div>

        {/* Asymmetrical Editorial Masonry Grid */}
        <div className="grid grid-cols-1 gap-5 md:grid-cols-12 md:auto-rows-[220px] lg:auto-rows-[255px]">
          {visibleItems.map((item, idx) => {
            const layoutClass =
              filter === 'All'
                ? item.gridClass
                : idx % 2 === 0
                  ? 'md:col-span-7 md:row-span-2 aspect-[16/10] md:aspect-auto md:h-full'
                  : 'md:col-span-5 md:row-span-2 aspect-[4/3] md:aspect-auto md:h-full';

            return (
              <motion.figure
                key={item.id}
                layout={!prefersReducedMotion}
                initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.12 }}
                transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
                className={`group relative overflow-hidden bg-[#E5E9E2] ${layoutClass}`}
              >
                <button
                  type="button"
                  onClick={() => openLightbox(idx)}
                  aria-label={`View ${item.title} in fullscreen gallery`}
                  className="block h-full w-full cursor-pointer text-left focus-visible:outline-offset-[-3px]"
                >
                  <EditorialImage
                    src={item.image}
                    alt={item.alt}
                    className="h-full w-full"
                    imgClassName="transition-transform duration-700 ease-out group-hover:scale-[1.045]"
                    fallbackTitle={item.title}
                  />

                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#131A15]/78 via-[#131A15]/10 to-transparent opacity-80 transition-opacity duration-300 group-hover:opacity-95"
                  />

                  <figcaption className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 p-5 text-[#FCFDFB] md:p-6">
                    <div>
                      <p className="text-[11px] tracking-[0.12em] text-white/75">
                        {item.category} · {item.detail}
                      </p>
                      <p className="mt-1 font-editorial text-xl font-normal md:text-2xl">
                        {item.title}
                      </p>
                    </div>
                    <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center border border-white/30 bg-[#131A15]/30 text-white opacity-85 transition-all duration-200 group-hover:border-white group-hover:bg-white group-hover:text-[#171C18]">
                      <Expand className="h-3.5 w-3.5" strokeWidth={1.6} />
                    </span>
                  </figcaption>
                </button>
              </motion.figure>
            );
          })}
        </div>
      </div>

      {/* Fullscreen Lightbox with Keyboard Navigation */}
      <AnimatePresence>
        {activeLightboxItem && lightboxIndex !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            role="dialog"
            aria-modal="true"
            aria-label={`Gallery lightbox: ${activeLightboxItem.title}`}
            onClick={closeLightbox}
            className="fixed inset-0 z-50 flex flex-col justify-between bg-[#0F1410]/96 p-5 text-[#F6F7F5] backdrop-blur-sm md:p-10"
          >
            {/* Top Bar */}
            <div className="flex items-center justify-between gap-4">
              <div className="text-xs tracking-[0.16em] text-white/70">
                <span>
                  {String(lightboxIndex + 1).padStart(2, '0')} /{' '}
                  {String(visibleItems.length).padStart(2, '0')}
                </span>
                <span className="mx-3" aria-hidden="true">
                  ·
                </span>
                <span>{activeLightboxItem.category}</span>
              </div>

              <button
                type="button"
                onClick={closeLightbox}
                aria-label="Close fullscreen gallery"
                className="inline-flex h-11 w-11 cursor-pointer items-center justify-center border border-white/20 text-white transition-colors hover:border-white hover:bg-white hover:text-[#171C18]"
              >
                <X className="h-5 w-5" strokeWidth={1.6} />
              </button>
            </div>

            {/* Center Image & Navigation Controls */}
            <div
              onClick={(e) => e.stopPropagation()}
              className="relative mx-auto my-4 flex w-full max-w-5xl flex-1 items-center justify-center"
            >
              {visibleItems.length > 1 && (
                <button
                  type="button"
                  onClick={showPrev}
                  aria-label="Previous photograph"
                  className="absolute left-0 z-10 inline-flex h-11 w-11 cursor-pointer items-center justify-center border border-white/25 bg-[#131A15]/75 text-white transition-colors hover:border-white hover:bg-white hover:text-[#171C18] md:-left-16"
                >
                  <ChevronLeft className="h-5 w-5" strokeWidth={1.6} />
                </button>
              )}

              <AnimatePresence mode="wait">
                <motion.div
                  key={activeLightboxItem.id}
                  initial={prefersReducedMotion ? false : { opacity: 0, scale: 0.985 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={prefersReducedMotion ? undefined : { opacity: 0, scale: 0.985 }}
                  transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
                  className="max-h-[70vh] w-full overflow-hidden"
                >
                  <img
                    src={activeLightboxItem.image}
                    alt={activeLightboxItem.alt}
                    referrerPolicy="no-referrer"
                    className="mx-auto max-h-[70vh] w-auto max-w-full object-contain"
                  />
                </motion.div>
              </AnimatePresence>

              {visibleItems.length > 1 && (
                <button
                  type="button"
                  onClick={showNext}
                  aria-label="Next photograph"
                  className="absolute right-0 z-10 inline-flex h-11 w-11 cursor-pointer items-center justify-center border border-white/25 bg-[#131A15]/75 text-white transition-colors hover:border-white hover:bg-white hover:text-[#171C18] md:-right-16"
                >
                  <ChevronRight className="h-5 w-5" strokeWidth={1.6} />
                </button>
              )}
            </div>

            {/* Bottom Caption */}
            <div
              onClick={(e) => e.stopPropagation()}
              className="mx-auto flex w-full max-w-5xl flex-col justify-between gap-2 border-t border-white/15 pt-4 sm:flex-row sm:items-end"
            >
              <div>
                <h3 className="font-editorial text-2xl font-normal text-[#FCFDFB]">
                  {activeLightboxItem.title}
                </h3>
                <p className="mt-1 text-sm text-white/75">
                  {activeLightboxItem.caption}
                </p>
              </div>
              <p className="text-xs tracking-[0.08em] text-white/55 whitespace-nowrap">
                {activeLightboxItem.detail} · Use arrow keys or Esc
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
