import { useState } from 'react';
import {
  ArrowUpRight,
  Check,
  Copy,
  MapPin,
  MessageCircle,
  Navigation,
} from 'lucide-react';
import { IMAGES, LOCATION_INFO } from '../data/nomaData';
import { EditorialImage } from './EditorialImage';

export function LocationSection() {
  const [viewMode, setViewMode] = useState<'map' | 'courtyard'>('map');
  const [copiedAddress, setCopiedAddress] = useState(false);

  const handleCopyAddress = async () => {
    const fullAddress = `${LOCATION_INFO.addressLine1}, ${LOCATION_INFO.addressLine2}`;
    try {
      await navigator.clipboard.writeText(fullAddress);
      setCopiedAddress(true);
      window.setTimeout(() => setCopiedAddress(false), 2200);
    } catch {
      setCopiedAddress(false);
    }
  };

  const whatsappUrl = `https://wa.me/${LOCATION_INFO.whatsappNumber}?text=${encodeURIComponent(
    'Hello NŌMA Garden, I would like to reserve a table.'
  )}`;

  return (
    <section
      id="location"
      aria-labelledby="location-heading"
      className="bg-[#F6F7F5] py-24 md:py-36"
    >
      <div className="mx-auto max-w-[1360px] px-6 md:px-10">
        <div className="grid grid-cols-1 items-stretch gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Left Column: Visit Details & Actions */}
          <div className="flex flex-col justify-between lg:col-span-5">
            <div>
              <p className="text-xs font-medium tracking-[0.22em] text-[#6D776F]">
                LOCATION &amp; VISIT US
              </p>
              <h2
                id="location-heading"
                className="mt-4 font-editorial text-[clamp(2.35rem,4.2vw,3.85rem)] font-normal leading-[1.06] tracking-[-0.015em] text-[#171C18]"
              >
                Find Your Way
                <br />
                <span className="italic">to the Garden.</span>
              </h2>
              <p className="mt-5 max-w-md text-[15px] leading-[1.75] text-[#4C564E]">
                Set along the quiet ridge of Sanggingan, ten minutes west of
                central Ubud, with private garden parking and shaded valet
                arrival.
              </p>

              {/* Address, Hours & Contact */}
              <dl className="mt-10 space-y-6 border-t border-[#171C18]/10 pt-8 text-sm">
                <div>
                  <dt className="text-xs font-medium tracking-[0.14em] text-[#6D776F]">
                    ADDRESS
                  </dt>
                  <dd className="mt-1.5 text-[#171C18]">
                    <p>{LOCATION_INFO.addressLine1}</p>
                    <p className="text-[#4C564E]">{LOCATION_INFO.addressLine2}</p>
                    <button
                      type="button"
                      onClick={handleCopyAddress}
                      className="mt-2 inline-flex cursor-pointer items-center gap-1.5 text-xs font-medium text-[#243E2C] transition-opacity hover:opacity-80"
                    >
                      {copiedAddress ? (
                        <>
                          <Check className="h-3.5 w-3.5" strokeWidth={1.8} />
                          <span>Address copied</span>
                        </>
                      ) : (
                        <>
                          <Copy className="h-3.5 w-3.5" strokeWidth={1.6} />
                          <span>Copy address</span>
                        </>
                      )}
                    </button>
                  </dd>
                </div>

                <div>
                  <dt className="text-xs font-medium tracking-[0.14em] text-[#6D776F]">
                    OPENING HOURS
                  </dt>
                  <dd className="mt-1.5 text-[#171C18]">
                    <p>{LOCATION_INFO.hoursDaily}</p>
                    <p className="mt-0.5 text-xs text-[#6D776F]">
                      {LOCATION_INFO.lastOrder}
                    </p>
                  </dd>
                </div>

                <div>
                  <dt className="text-xs font-medium tracking-[0.14em] text-[#6D776F]">
                    CONTACT
                  </dt>
                  <dd className="mt-1.5 space-y-1 text-[#171C18]">
                    <p>
                      <a
                        href={`tel:${LOCATION_INFO.phoneDisplay.replace(/\s/g, '')}`}
                        className="transition-colors hover:text-[#243E2C]"
                      >
                        {LOCATION_INFO.phoneDisplay}
                      </a>
                    </p>
                    <p>
                      <a
                        href={`mailto:${LOCATION_INFO.email}`}
                        className="text-[#4C564E] transition-colors hover:text-[#243E2C]"
                      >
                        {LOCATION_INFO.email}
                      </a>
                    </p>
                  </dd>
                </div>
              </dl>
            </div>

            {/* Direct Visit Actions */}
            <div className="mt-10 flex flex-wrap items-center gap-3.5">
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-[#243E2C] px-6 py-3.5 text-[13px] font-medium tracking-[0.04em] text-[#FCFDFB] whitespace-nowrap shrink-0 transition-colors duration-200 hover:bg-[#182C1E]"
              >
                <MessageCircle className="h-4 w-4" strokeWidth={1.6} />
                <span>WhatsApp Reservation</span>
              </a>

              <a
                href={LOCATION_INFO.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 border border-[#171C18]/20 bg-transparent px-6 py-3.5 text-[13px] font-medium tracking-[0.04em] text-[#171C18] whitespace-nowrap shrink-0 transition-colors duration-200 hover:border-[#171C18] hover:bg-[#ECEFE9]"
              >
                <Navigation className="h-4 w-4" strokeWidth={1.6} />
                <span>Get Directions</span>
                <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.6} />
              </a>
            </div>
          </div>

          {/* Right Column: Split Architectural View & Google Maps Integration */}
          <div className="flex flex-col lg:col-span-7">
            <div className="mb-4 flex items-center justify-between gap-4">
              <div
                role="tablist"
                aria-label="Location visual view"
                className="inline-flex border border-[#171C18]/12 bg-[#ECEFE9] p-1"
              >
                <button
                  type="button"
                  role="tab"
                  aria-selected={viewMode === 'map'}
                  onClick={() => setViewMode('map')}
                  className={`cursor-pointer px-4 py-1.5 text-xs font-medium tracking-[0.04em] whitespace-nowrap transition-colors ${
                    viewMode === 'map'
                      ? 'bg-[#FCFDFB] text-[#171C18]'
                      : 'text-[#4C564E] hover:text-[#171C18]'
                  }`}
                >
                  Google Map View
                </button>
                <button
                  type="button"
                  role="tab"
                  aria-selected={viewMode === 'courtyard'}
                  onClick={() => setViewMode('courtyard')}
                  className={`cursor-pointer px-4 py-1.5 text-xs font-medium tracking-[0.04em] whitespace-nowrap transition-colors ${
                    viewMode === 'courtyard'
                      ? 'bg-[#FCFDFB] text-[#171C18]'
                      : 'text-[#4C564E] hover:text-[#171C18]'
                  }`}
                >
                  Arrival Courtyard
                </button>
              </div>

              <span className="hidden text-xs tracking-[0.08em] text-[#6D776F] sm:inline">
                {LOCATION_INFO.coordinates}
              </span>
            </div>

            <div className="relative min-h-[420px] flex-1 overflow-hidden border border-[#171C18]/10 bg-[#ECEFE9] lg:min-h-[520px]">
              {viewMode === 'map' ? (
                <div className="relative flex h-full w-full flex-col justify-between bg-[#E5EAE2] p-6 sm:p-8">
                  {/* Architectural Topographic & Street Map Graphic for Sanggingan, Ubud */}
                  <svg
                    viewBox="0 0 800 560"
                    fill="none"
                    aria-hidden="true"
                    className="absolute inset-0 h-full w-full object-cover"
                  >
                    <rect width="800" height="560" fill="#E8ECE5" />
                    {/* Valley topographic contours */}
                    <path
                      d="M-40 120 C 120 140, 210 60, 360 110 C 520 160, 620 80, 840 130"
                      stroke="#D4DCD0"
                      strokeWidth="1.5"
                    />
                    <path
                      d="M-40 240 C 140 210, 260 290, 430 230 C 590 175, 680 250, 840 210"
                      stroke="#D4DCD0"
                      strokeWidth="1.5"
                    />
                    <path
                      d="M-40 390 C 180 350, 310 440, 480 370 C 640 310, 720 400, 840 360"
                      stroke="#D4DCD0"
                      strokeWidth="1.5"
                    />
                    {/* Botanical canopy zones */}
                    <ellipse cx="185" cy="180" rx="110" ry="75" fill="#D9E2D4" />
                    <ellipse cx="620" cy="360" rx="135" ry="90" fill="#D9E2D4" />
                    <ellipse cx="430" cy="275" rx="95" ry="68" fill="#CEDAC8" />
                    {/* Campuhan River line */}
                    <path
                      d="M150 -20 C 190 130, 120 260, 185 380 C 230 460, 200 520, 210 580"
                      stroke="#C2D1C6"
                      strokeWidth="12"
                      strokeLinecap="round"
                    />
                    {/* Jl. Raya Sanggingan road */}
                    <path
                      d="M-20 470 C 170 410, 310 330, 440 280 C 580 225, 680 140, 830 85"
                      stroke="#FCFDFB"
                      strokeWidth="14"
                      strokeLinecap="round"
                    />
                    <path
                      d="M-20 470 C 170 410, 310 330, 440 280 C 580 225, 680 140, 830 85"
                      stroke="#CFD6CB"
                      strokeWidth="1.5"
                      strokeDasharray="6 6"
                    />
                    {/* Side garden lane */}
                    <path
                      d="M440 280 L 535 375 L 680 410"
                      stroke="#FCFDFB"
                      strokeWidth="7"
                      strokeLinecap="round"
                    />
                    {/* Subtle street labels */}
                    <text
                      x="195"
                      y="395"
                      fill="#6D776F"
                      fontSize="11"
                      letterSpacing="2"
                      fontFamily="Plus Jakarta Sans, sans-serif"
                    >
                      JL. RAYA SANGGINGAN
                    </text>
                    <text
                      x="55"
                      y="175"
                      fill="#6D776F"
                      fontSize="10"
                      letterSpacing="1.8"
                      fontFamily="Plus Jakarta Sans, sans-serif"
                    >
                      CAMPUHAN RIDGE
                    </text>
                    <text
                      x="575"
                      y="148"
                      fill="#6D776F"
                      fontSize="10"
                      letterSpacing="1.8"
                      fontFamily="Plus Jakarta Sans, sans-serif"
                    >
                      TO UBUD CENTER
                    </text>
                  </svg>

                  {/* Top Map Label */}
                  <div className="relative z-10 flex items-center justify-between">
                    <span className="bg-[#FCFDFB]/92 px-3.5 py-1.5 text-xs font-medium tracking-[0.08em] text-[#171C18] backdrop-blur-xs">
                      Sanggingan Valley · Ubud
                    </span>
                    <a
                      href={LOCATION_INFO.mapsUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 bg-[#FCFDFB]/92 px-3.5 py-1.5 text-xs font-medium text-[#243E2C] backdrop-blur-xs transition-colors hover:bg-white"
                    >
                      <span>Open in Google Maps</span>
                      <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.6} />
                    </a>
                  </div>

                  {/* Center Architectural Pin Marker */}
                  <div className="relative z-10 my-auto flex flex-col items-center">
                    <div className="flex flex-col items-center">
                      <div className="flex items-center gap-2 bg-[#243E2C] px-4 py-2 text-[#FCFDFB] shadow-md">
                        <MapPin className="h-4 w-4 shrink-0" strokeWidth={1.7} />
                        <span className="font-editorial text-lg tracking-[0.12em]">
                          NŌMA GARDEN
                        </span>
                      </div>
                      <div className="h-5 w-[1.5px] bg-[#243E2C]" />
                      <div className="h-2.5 w-2.5 rounded-full border-2 border-[#FCFDFB] bg-[#243E2C]" />
                    </div>
                  </div>

                  {/* Bottom Embedded Architectural Thumbnail Strip */}
                  <div className="relative z-10 flex items-center gap-4 border border-[#171C18]/10 bg-[#FCFDFB]/95 p-3.5 backdrop-blur-xs">
                    <EditorialImage
                      src={IMAGES.philosophyArch}
                      alt="NŌMA Garden courtyard entrance"
                      className="h-16 w-20 shrink-0"
                    />
                    <div className="min-w-0 flex-1">
                      <p className="font-editorial text-lg leading-tight text-[#171C18]">
                        NŌMA Garden Pavilion
                      </p>
                      <p className="mt-0.5 truncate text-xs text-[#4C564E]">
                        {LOCATION_INFO.addressLine1}, Ubud · Complimentary Valet
                      </p>
                    </div>
                  </div>
                </div>
              ) : (
                <EditorialImage
                  src={IMAGES.philosophyArch}
                  alt="Architectural courtyard entrance of NŌMA Garden with stone stepping path and tropical ferns"
                  className="h-full min-h-[420px] w-full lg:min-h-[520px]"
                  fallbackTitle="NŌMA Garden Arrival"
                />
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
