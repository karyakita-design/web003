import { useRef } from 'react';
import { motion, useReducedMotion, useScroll, useTransform } from 'motion/react';
import { ArrowDown, ArrowUpRight } from 'lucide-react';
import { IMAGES } from '../data/nomaData';
import { EditorialImage } from './EditorialImage';

interface HeroSectionProps {
  onExploreSpace: () => void;
  onReserveTable: () => void;
}

export function HeroSection({ onExploreSpace, onReserveTable }: HeroSectionProps) {
  const containerRef = useRef<HTMLElement>(null);
  const prefersReducedMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end start'],
  });

  const imageY = useTransform(scrollYProgress, [0, 1], ['0%', '14%']);
  const imageScale = useTransform(scrollYProgress, [0, 1], [1.03, 1.1]);
  const contentOpacity = useTransform(scrollYProgress, [0, 0.7], [1, 0.25]);

  return (
    <section
      id="home"
      ref={containerRef}
      aria-label="Welcome to NŌMA Garden"
      className="relative flex min-h-[100svh] w-full items-end overflow-hidden bg-[#131A15]"
    >
      {/* Full-bleed Architectural Photography with Subtle Parallax */}
      <motion.div
        style={prefersReducedMotion ? undefined : { y: imageY, scale: imageScale }}
        className="absolute inset-0 will-change-transform"
      >
        <EditorialImage
          src={IMAGES.heroGarden}
          alt="NŌMA Garden contemporary tropical outdoor café pavilion surrounded by mature frangipani trees, volcanic stone pathways, and sunlit teak dining tables"
          className="h-full w-full"
          priority
          fallbackTitle="NŌMA Garden"
        />
      </motion.div>

      {/* Measured Contrast Scrims for Legibility Across All Luminance Frames */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#131A15]/60 via-[#131A15]/25 to-[#131A15]/82"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#131A15]/68 via-[#131A15]/25 to-transparent"
      />

      {/* Hero Editorial Content */}
      <motion.div
        style={prefersReducedMotion ? undefined : { opacity: contentOpacity }}
        className="relative z-10 mx-auto w-full max-w-[1360px] px-6 pt-32 pb-16 md:px-10 md:pb-24"
      >
        <div className="max-w-2xl">
          <motion.p
            initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
            className="mb-5 text-xs font-medium tracking-[0.26em] text-[#E6ECE5]/90"
          >
            NŌMA GARDEN · UBUD, BALI
          </motion.p>

          <motion.h1
            initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
            className="font-editorial text-[clamp(2.85rem,6vw,5.25rem)] font-normal leading-[1.03] tracking-[-0.015em] text-[#FCFDFB]"
          >
            Where Nature
            <br />
            <span className="italic font-normal">Meets Every Moment.</span>
          </motion.h1>

          <motion.p
            initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, delay: 0.18, ease: [0.16, 1, 0.3, 1] }}
            className="mt-6 max-w-lg text-[15px] leading-[1.7] tracking-[0.01em] text-[#E9EFE8]/90 md:text-base"
          >
            An intimate garden escape for thoughtfully crafted food, meaningful
            conversations, and moments worth slowing down for.
          </motion.p>

          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, delay: 0.28, ease: [0.16, 1, 0.3, 1] }}
            className="mt-9 flex flex-wrap items-center gap-4 sm:gap-6"
          >
            <button
              type="button"
              onClick={onReserveTable}
              className="inline-flex cursor-pointer items-center gap-2.5 bg-[#FCFDFB] px-7 py-3.5 text-[13px] font-medium tracking-[0.05em] text-[#171C18] whitespace-nowrap shrink-0 transition-colors duration-200 hover:bg-[#E7ECE5]"
            >
              <span>Reserve a Table</span>
              <ArrowUpRight className="h-4 w-4" strokeWidth={1.6} />
            </button>

            <button
              type="button"
              onClick={onExploreSpace}
              className="group inline-flex cursor-pointer items-center gap-2 border-b border-white/45 py-2 text-[13px] font-medium tracking-[0.06em] text-[#FCFDFB] whitespace-nowrap shrink-0 transition-colors duration-200 hover:border-white"
            >
              <span>Explore Our Space</span>
            </button>
          </motion.div>
        </div>

        {/* Bottom Architectural Coordinates & Scroll Cue */}
        <div className="mt-16 flex items-end justify-between border-t border-white/15 pt-6 md:mt-24">
          <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs tracking-[0.08em] text-white/70">
            <span>Open Daily 07:30 – 22:00</span>
            <span aria-hidden="true">·</span>
            <span>Sanggingan Valley Sanctuary</span>
          </div>

          <button
            type="button"
            onClick={onExploreSpace}
            aria-label="Scroll to explore NŌMA Garden"
            className="group inline-flex cursor-pointer items-center gap-2.5 text-xs tracking-[0.14em] text-white/80 transition-colors hover:text-white"
          >
            <span className="hidden sm:inline">Scroll</span>
            <motion.span
              animate={prefersReducedMotion ? undefined : { y: [0, 4, 0] }}
              transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut' }}
              className="inline-flex h-8 w-8 items-center justify-center border border-white/30 transition-colors group-hover:border-white/70"
            >
              <ArrowDown className="h-3.5 w-3.5" strokeWidth={1.5} />
            </motion.span>
          </button>
        </div>
      </motion.div>
    </section>
  );
}
