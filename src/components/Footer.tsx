import { ArrowUpRight, Instagram } from 'lucide-react';
import { LOCATION_INFO, NAV_ITEMS } from '../data/nomaData';

interface FooterProps {
  onNavigate: (sectionId: string) => void;
  onReserveClick: () => void;
}

export function Footer({ onNavigate, onReserveClick }: FooterProps) {
  return (
    <footer className="bg-[#131A15] text-[#E6ECE5]">
      <div className="mx-auto max-w-[1360px] px-6 py-20 md:px-10 md:py-24">
        <div className="grid grid-cols-1 gap-12 border-b border-white/12 pb-16 md:grid-cols-12">
          {/* Brand Column */}
          <div className="md:col-span-5">
            <a
              href="#home"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('home');
              }}
              className="font-editorial text-3xl font-normal tracking-[0.18em] text-[#FCFDFB]"
            >
              NŌMA GARDEN
            </a>
            <p className="mt-5 max-w-sm text-sm leading-[1.8] text-[#BCC7BC]">
              A contemporary botanical outdoor café sanctuary designed for
              thoughtful cuisine, quiet architecture, and moments worth slowing
              down for.
            </p>
            <div className="mt-7">
              <button
                type="button"
                onClick={onReserveClick}
                className="inline-flex cursor-pointer items-center gap-2 border-b border-white/40 pb-1 text-xs font-medium tracking-[0.12em] text-[#FCFDFB] transition-colors hover:border-white"
              >
                <span>Reserve Your Table</span>
                <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.6} />
              </button>
            </div>
          </div>

          {/* Navigation Column */}
          <div className="md:col-span-2">
            <h3 className="font-sans text-xs font-medium tracking-[0.18em] text-[#8F9C90]">
              EXPLORE
            </h3>
            <ul className="mt-5 space-y-3 text-sm">
              {NAV_ITEMS.map((item) => (
                <li key={item.id}>
                  <a
                    href={item.href}
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigate(item.id);
                    }}
                    className="text-[#D4DDD4] transition-colors hover:text-white"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Opening Hours Column */}
          <div className="md:col-span-2">
            <h3 className="font-sans text-xs font-medium tracking-[0.18em] text-[#8F9C90]">
              HOURS
            </h3>
            <div className="mt-5 space-y-2 text-sm text-[#D4DDD4]">
              <p>Monday – Sunday</p>
              <p className="text-[#FCFDFB]">07:30 – 22:00 WITA</p>
              <p className="pt-1 text-xs text-[#99A59A]">
                {LOCATION_INFO.lastOrder}
              </p>
            </div>
          </div>

          {/* Contact & Social Column */}
          <div className="md:col-span-3">
            <h3 className="font-sans text-xs font-medium tracking-[0.18em] text-[#8F9C90]">
              VISIT &amp; CONNECT
            </h3>
            <div className="mt-5 space-y-2.5 text-sm text-[#D4DDD4]">
              <p>{LOCATION_INFO.addressLine1}</p>
              <p className="text-[#99A59A]">{LOCATION_INFO.addressLine2}</p>
              <p className="pt-1">
                <a
                  href={`tel:${LOCATION_INFO.phoneDisplay.replace(/\s/g, '')}`}
                  className="transition-colors hover:text-white"
                >
                  {LOCATION_INFO.phoneDisplay}
                </a>
              </p>
              <p>
                <a
                  href={`mailto:${LOCATION_INFO.email}`}
                  className="transition-colors hover:text-white"
                >
                  {LOCATION_INFO.email}
                </a>
              </p>
              <div className="pt-3">
                <a
                  href="https://instagram.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-xs tracking-[0.08em] text-[#FCFDFB] transition-opacity hover:opacity-80"
                >
                  <Instagram className="h-4 w-4" strokeWidth={1.6} />
                  <span>{LOCATION_INFO.instagramHandle}</span>
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Quiet Legal Strip */}
        <div className="flex flex-col items-start justify-between gap-4 pt-8 text-xs tracking-[0.05em] text-[#8F9C90] sm:flex-row sm:items-center">
          <p>© 2026 NŌMA Garden. All rights reserved.</p>
          <p>Sanggingan Valley · Ubud, Bali</p>
        </div>
      </div>
    </footer>
  );
}
