import { motion, useReducedMotion } from 'motion/react';
import { ArrowUpRight } from 'lucide-react';
import { GARDEN_EXPERIENCES, SeatingAreaId } from '../data/nomaData';
import { EditorialImage } from './EditorialImage';

interface ExperienceSectionProps {
  onSelectSeatingArea: (area: SeatingAreaId) => void;
}

export function ExperienceSection({ onSelectSeatingArea }: ExperienceSectionProps) {
  const prefersReducedMotion = useReducedMotion();
  const [openGarden, hiddenCorner, sunsetTerrace] = GARDEN_EXPERIENCES;

  return (
    <section
      id="experience"
      aria-labelledby="experience-heading"
      className="border-t border-[#171C18]/8 bg-[#ECEFE9] py-24 md:py-36"
    >
      <div className="mx-auto max-w-[1360px] px-6 md:px-10">
        {/* Section Header */}
        <div className="grid grid-cols-1 items-end gap-6 pb-16 md:grid-cols-12 md:pb-20">
          <div className="md:col-span-7">
            <p className="text-xs font-medium tracking-[0.22em] text-[#6D776F]">
              THE GARDEN EXPERIENCE
            </p>
            <h2
              id="experience-heading"
              className="mt-4 font-editorial text-[clamp(2.35rem,4.4vw,4rem)] font-normal leading-[1.06] tracking-[-0.015em] text-[#171C18]"
            >
              Three Destinations
              <br />
              <span className="italic">Within One Sanctuary.</span>
            </h2>
          </div>

          <p className="max-w-md text-[15px] leading-[1.75] text-[#4C564E] md:col-span-5 md:ml-auto">
            Each corner of NŌMA Garden follows the rhythm of tropical light and
            breeze. Choose the atmosphere that matches your morning, afternoon,
            or twilight gathering.
          </p>
        </div>

        {/* Destination A: Panoramic Feature Spread (The Open Garden) */}
        <motion.article
          initial={prefersReducedMotion ? false : { opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-12"
        >
          <div className="group relative lg:col-span-8">
            <div className="overflow-hidden">
              <EditorialImage
                src={openGarden.image}
                alt={openGarden.alt}
                className="aspect-[16/10] w-full"
                imgClassName="transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                fallbackTitle={openGarden.title}
              />
            </div>
            <div className="mt-3 flex flex-wrap items-center justify-between gap-2 text-xs tracking-[0.06em] text-[#6D776F]">
              <span>01 · {openGarden.atmosphere}</span>
              <span>Recommended {openGarden.bestTime}</span>
            </div>
          </div>

          <div className="lg:col-span-4 lg:pl-2">
            <p className="text-xs font-medium tracking-[0.18em] text-[#6D776F]">
              01. {openGarden.subtitle}
            </p>
            <h3 className="mt-3 font-editorial text-4xl font-normal leading-tight text-[#171C18]">
              {openGarden.title}
            </h3>
            <p className="mt-5 text-[15px] leading-[1.75] text-[#4C564E]">
              {openGarden.description}
            </p>
            <p className="mt-3 text-sm leading-[1.72] text-[#6D776F]">
              {openGarden.detail}
            </p>

            <div className="mt-7 flex items-center justify-between border-t border-[#171C18]/12 pt-5">
              <span className="text-xs tracking-[0.06em] text-[#4C564E]">
                {openGarden.seatingCapacity}
              </span>
              <button
                type="button"
                onClick={() => onSelectSeatingArea(openGarden.id)}
                className="group/btn inline-flex cursor-pointer items-center gap-1.5 text-[13px] font-medium tracking-[0.04em] text-[#243E2C] whitespace-nowrap shrink-0 transition-colors hover:text-[#182C1E]"
              >
                <span>Reserve This Space</span>
                <ArrowUpRight
                  className="h-4 w-4 transition-transform duration-200 group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5"
                  strokeWidth={1.6}
                />
              </button>
            </div>
          </div>
        </motion.article>

        {/* Destinations B & C: Asymmetrical Editorial Dual Spread */}
        <div className="mt-20 grid grid-cols-1 items-start gap-14 lg:mt-28 lg:grid-cols-12 lg:gap-12">
          {/* Destination B: The Hidden Corner (Vertical-ish Intimate Frame, 5 columns) */}
          <motion.article
            initial={prefersReducedMotion ? false : { opacity: 0, y: 26 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="group lg:col-span-5"
          >
            <div className="overflow-hidden">
              <EditorialImage
                src={hiddenCorner.image}
                alt={hiddenCorner.alt}
                className="aspect-[4/4.3] w-full"
                imgClassName="transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                fallbackTitle={hiddenCorner.title}
              />
            </div>

            <div className="mt-6">
              <p className="text-xs font-medium tracking-[0.18em] text-[#6D776F]">
                02. {hiddenCorner.subtitle}
              </p>
              <h3 className="mt-2.5 font-editorial text-3xl font-normal text-[#171C18] md:text-[2.1rem]">
                {hiddenCorner.title}
              </h3>
              <p className="mt-4 text-[15px] leading-[1.75] text-[#4C564E]">
                {hiddenCorner.description}
              </p>
              <p className="mt-2.5 text-sm leading-[1.72] text-[#6D776F]">
                {hiddenCorner.detail}
              </p>

              <div className="mt-6 flex items-center justify-between border-t border-[#171C18]/12 pt-4">
                <span className="text-xs tracking-[0.05em] text-[#4C564E]">
                  {hiddenCorner.seatingCapacity} · {hiddenCorner.bestTime}
                </span>
                <button
                  type="button"
                  onClick={() => onSelectSeatingArea(hiddenCorner.id)}
                  className="group/btn inline-flex cursor-pointer items-center gap-1.5 text-[13px] font-medium tracking-[0.04em] text-[#243E2C] whitespace-nowrap shrink-0 transition-colors hover:text-[#182C1E]"
                >
                  <span>Reserve This Space</span>
                  <ArrowUpRight
                    className="h-4 w-4 transition-transform duration-200 group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5"
                    strokeWidth={1.6}
                  />
                </button>
              </div>
            </div>
          </motion.article>

          {/* Destination C: The Sunset Terrace (Offset Wide Golden-Hour Spread, 7 columns) */}
          <motion.article
            initial={prefersReducedMotion ? false : { opacity: 0, y: 26 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.8, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            className="group lg:col-span-7 lg:mt-20"
          >
            <div className="overflow-hidden">
              <EditorialImage
                src={sunsetTerrace.image}
                alt={sunsetTerrace.alt}
                className="aspect-[16/10] w-full"
                imgClassName="transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                fallbackTitle={sunsetTerrace.title}
              />
            </div>

            <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-12">
              <div className="md:col-span-7">
                <p className="text-xs font-medium tracking-[0.18em] text-[#6D776F]">
                  03. {sunsetTerrace.subtitle}
                </p>
                <h3 className="mt-2.5 font-editorial text-3xl font-normal text-[#171C18] md:text-[2.1rem]">
                  {sunsetTerrace.title}
                </h3>
                <p className="mt-4 text-[15px] leading-[1.75] text-[#4C564E]">
                  {sunsetTerrace.description}
                </p>
              </div>

              <div className="flex flex-col justify-between md:col-span-5 md:border-l md:border-[#171C18]/10 md:pl-6">
                <p className="text-sm leading-[1.72] text-[#6D776F]">
                  {sunsetTerrace.detail}
                </p>
                <div className="mt-6 space-y-3 border-t border-[#171C18]/12 pt-4 md:border-t-0 md:pt-0">
                  <p className="text-xs tracking-[0.05em] text-[#4C564E]">
                    {sunsetTerrace.seatingCapacity} · {sunsetTerrace.bestTime}
                  </p>
                  <button
                    type="button"
                    onClick={() => onSelectSeatingArea(sunsetTerrace.id)}
                    className="group/btn inline-flex cursor-pointer items-center gap-1.5 text-[13px] font-medium tracking-[0.04em] text-[#243E2C] whitespace-nowrap shrink-0 transition-colors hover:text-[#182C1E]"
                  >
                    <span>Reserve This Space</span>
                    <ArrowUpRight
                      className="h-4 w-4 transition-transform duration-200 group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5"
                      strokeWidth={1.6}
                    />
                  </button>
                </div>
              </div>
            </div>
          </motion.article>
        </div>
      </div>
    </section>
  );
}
