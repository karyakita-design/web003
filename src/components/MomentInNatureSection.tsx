import { useRef, useState } from 'react';
import {
  AnimatePresence,
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from 'motion/react';
import { ATMOSPHERE_MOMENTS, AtmosphereMoment } from '../data/nomaData';
import { EditorialImage } from './EditorialImage';

export function MomentInNatureSection() {
  const [activeMoment, setActiveMoment] = useState<AtmosphereMoment['id']>('twilight');
  const sectionRef = useRef<HTMLElement>(null);
  const prefersReducedMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  });

  const parallaxY = useTransform(scrollYProgress, [0, 1], ['-6%', '6%']);
  const current =
    ATMOSPHERE_MOMENTS.find((moment) => moment.id === activeMoment) ||
    ATMOSPHERE_MOMENTS[2];

  return (
    <section
      ref={sectionRef}
      aria-labelledby="moment-heading"
      className="relative overflow-hidden bg-[#131A15] py-24 text-[#F6F7F5] md:py-36"
    >
      <div className="mx-auto max-w-[1360px] px-6 md:px-10">
        {/* Editorial Opening */}
        <div className="grid grid-cols-1 items-end gap-8 pb-12 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <p className="text-xs font-medium tracking-[0.22em] text-[#C6CFC6]">
              A MOMENT IN NATURE
            </p>
            <h2
              id="moment-heading"
              className="mt-4 font-editorial text-[clamp(2.35rem,4.5vw,4.1rem)] font-normal leading-[1.06] tracking-[-0.015em] text-[#FCFDFB]"
            >
              More Than Just a
              <br />
              <span className="italic">Place to Dine.</span>
            </h2>
          </div>

          {/* Time-of-Day Rhythm Selector */}
          <div className="flex flex-wrap items-center gap-2 lg:col-span-5 lg:justify-end">
            {ATMOSPHERE_MOMENTS.map((moment) => {
              const isActive = moment.id === activeMoment;
              return (
                <button
                  key={moment.id}
                  type="button"
                  onClick={() => setActiveMoment(moment.id)}
                  className={`cursor-pointer px-4 py-2 text-xs font-medium tracking-[0.06em] whitespace-nowrap shrink-0 transition-colors duration-200 ${
                    isActive
                      ? 'bg-[#FCFDFB] text-[#131A15]'
                      : 'border border-white/20 text-[#DCE3DC] hover:border-white/50 hover:text-white'
                  }`}
                >
                  {moment.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Full-Width Cinematic Frame with Subtle Parallax */}
        <div className="relative overflow-hidden bg-[#1A241D]">
          <div className="relative aspect-[16/10] w-full overflow-hidden md:aspect-[16/8.2]">
            <AnimatePresence mode="wait">
              <motion.div
                key={current.id}
                initial={prefersReducedMotion ? false : { opacity: 0.25 }}
                animate={{ opacity: 1 }}
                exit={prefersReducedMotion ? undefined : { opacity: 0.25 }}
                transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
                style={prefersReducedMotion ? undefined : { y: parallaxY }}
                className="h-[114%] w-full -mt-[4%] will-change-transform"
              >
                <EditorialImage
                  src={current.image}
                  alt={current.imageAlt}
                  className="h-full w-full"
                  fallbackTitle={current.label}
                />
              </motion.div>
            </AnimatePresence>

            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#131A15]/88 via-[#131A15]/25 to-transparent"
            />

            <div className="absolute inset-x-0 bottom-0 p-6 md:p-12">
              <AnimatePresence mode="wait">
                <motion.div
                  key={current.id}
                  initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={prefersReducedMotion ? undefined : { opacity: 0, y: -8 }}
                  transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                  className="grid grid-cols-1 items-end gap-6 lg:grid-cols-12"
                >
                  <div className="lg:col-span-7">
                    <p className="text-xs tracking-[0.16em] text-[#D7E0D7]/85">
                      {current.label} · {current.timeRange}
                    </p>
                    <h3 className="mt-2 font-editorial text-2xl font-normal leading-snug text-[#FCFDFB] md:text-4xl">
                      {current.title}
                    </h3>
                  </div>
                  <div className="lg:col-span-5">
                    <p className="text-sm leading-[1.75] text-[#E3E9E3]/90 md:text-[15px]">
                      {current.description}
                    </p>
                    <p className="mt-3 text-xs tracking-[0.06em] text-[#BCC7BC]">
                      {current.sensoryNote}
                    </p>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </div>

        {/* Three Quiet Sensory Chapters Below the Frame */}
        <div className="mt-14 grid grid-cols-1 gap-8 border-t border-white/12 pt-10 md:grid-cols-3 md:gap-10">
          {ATMOSPHERE_MOMENTS.map((moment, idx) => {
            const isActive = moment.id === activeMoment;
            return (
              <button
                key={moment.id}
                type="button"
                onClick={() => setActiveMoment(moment.id)}
                className={`group cursor-pointer text-left transition-opacity duration-200 ${
                  isActive ? 'opacity-100' : 'opacity-60 hover:opacity-90'
                }`}
              >
                <div className="flex items-baseline justify-between border-b border-white/15 pb-3">
                  <span className="font-editorial text-2xl text-[#FCFDFB]">
                    0{idx + 1}. {moment.label}
                  </span>
                  <span className="text-xs tracking-[0.08em] text-[#C6CFC6]">
                    {moment.timeRange}
                  </span>
                </div>
                <p className="mt-3.5 text-sm leading-[1.7] text-[#D4DDD4]">
                  {moment.sensoryNote}
                </p>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
