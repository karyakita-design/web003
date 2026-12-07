import { motion, useReducedMotion } from 'motion/react';
import { IMAGES } from '../data/nomaData';
import { EditorialImage } from './EditorialImage';

export function PhilosophySection() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section
      id="story"
      aria-labelledby="philosophy-heading"
      className="bg-[#F6F7F5] py-24 md:py-36"
    >
      <div className="mx-auto max-w-[1360px] px-6 md:px-10">
        <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Left Column: Large Vertical Architectural Photograph */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-6"
          >
            <div className="relative">
              <EditorialImage
                src={IMAGES.philosophyArch}
                alt="Limewash concrete courtyard archway surrounded by lush tropical ferns and moss-lined stepping stones at NŌMA Garden"
                className="aspect-[3/4] w-full"
                fallbackTitle="Courtyard Architecture"
              />
              <p className="mt-4 flex items-center justify-between text-xs tracking-[0.06em] text-[#6D776F]">
                <span>South Courtyard Threshold</span>
                <span>Hand-troweled limewash &amp; volcanic stone</span>
              </p>
            </div>
          </motion.div>

          {/* Right Column: Editorial Narrative + Secondary Botanical Frame */}
          <div className="flex flex-col justify-between lg:col-span-6 lg:pl-6 lg:pt-10">
            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.75, ease: [0.16, 1, 0.3, 1] }}
            >
              <p className="text-xs font-medium tracking-[0.22em] text-[#6D776F]">
                THE NŌMA PHILOSOPHY / EST. 2026
              </p>

              <h2
                id="philosophy-heading"
                className="mt-5 font-editorial text-[clamp(2.35rem,4.2vw,3.85rem)] font-normal leading-[1.08] tracking-[-0.015em] text-[#171C18]"
              >
                A Little Escape
                <br />
                <span className="italic">From the Everyday.</span>
              </h2>

              <p className="mt-7 max-w-xl text-base leading-[1.78] text-[#4C564E] md:text-[17px]">
                Surrounded by nature and designed for unhurried moments, NŌMA is a
                place where thoughtful cuisine meets the beauty of outdoor living.
              </p>

              <p className="mt-5 max-w-xl text-[15px] leading-[1.78] text-[#4C564E]">
                Every architectural gesture defers to the existing landscape. Rather
                than enclosing the garden behind glass, our timber pavilions and
                mineral stone walkways weave gently between mature frangipani trees,
                fern beds, and rainwater channels—inviting light, breeze, and stillness
                to shape each table.
              </p>

              {/* Quiet Editorial Material Principles (Zero-Pill Unboxed Metadata) */}
              <div className="mt-10 grid grid-cols-3 gap-6 border-y border-[#171C18]/10 py-6">
                <div>
                  <p className="font-editorial text-2xl text-[#171C18]">1,800 m²</p>
                  <p className="mt-1 text-xs tracking-[0.04em] text-[#6D776F]">
                    Living Botanical Grounds
                  </p>
                </div>
                <div>
                  <p className="font-editorial text-2xl text-[#171C18]">100%</p>
                  <p className="mt-1 text-xs tracking-[0.04em] text-[#6D776F]">
                    Open-Air Architecture
                  </p>
                </div>
                <div>
                  <p className="font-editorial text-2xl text-[#171C18]">42 Seats</p>
                  <p className="mt-1 text-xs tracking-[0.04em] text-[#6D776F]">
                    Intimate Table Spacing
                  </p>
                </div>
              </div>
            </motion.div>

            {/* Offset Secondary Botanical Image */}
            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.8, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
              className="mt-12 lg:ml-auto lg:mt-16 lg:w-[78%]"
            >
              <EditorialImage
                src={IMAGES.hiddenCorner}
                alt="Botanical garden foliage, elephant ear plants, and carved river stone table inside NŌMA Garden"
                className="aspect-[16/10] w-full"
                fallbackTitle="Botanical Detail"
              />
              <p className="mt-3 text-xs tracking-[0.05em] text-[#6D776F]">
                Native ferns, elephant ear canopies &amp; quiet water basins
              </p>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
