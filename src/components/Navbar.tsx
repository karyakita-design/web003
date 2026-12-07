import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Menu, X } from 'lucide-react';
import { NAV_ITEMS } from '../data/nomaData';

interface NavbarProps {
  activeSection: string;
  onNavigate: (sectionId: string) => void;
  onReserveClick: () => void;
}

export function Navbar({ activeSection, onNavigate, onReserveClick }: NavbarProps) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 48);
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    if (!mobileOpen) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMobileOpen(false);
      }
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [mobileOpen]);

  const handleLinkClick = (sectionId: string) => {
    setMobileOpen(false);
    onNavigate(sectionId);
  };

  const handleReserve = () => {
    setMobileOpen(false);
    onReserveClick();
  };

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-40 transition-colors duration-300 ${
          isScrolled
            ? 'border-b border-[#171C18]/10 bg-[#F6F7F5]/95 text-[#171C18] backdrop-blur-md'
            : 'border-b border-transparent bg-transparent text-[#F6F7F5]'
        }`}
      >
        <div className="mx-auto flex h-16 max-w-[1360px] items-center justify-between gap-8 px-6 md:h-20 md:px-10">
          {/* Zone 1: Brand Wordmark */}
          <a
            href="#home"
            onClick={(e) => {
              e.preventDefault();
              handleLinkClick('home');
            }}
            className="font-editorial text-2xl font-medium tracking-[0.18em] whitespace-nowrap shrink-0 transition-opacity duration-200 hover:opacity-80 md:text-[1.65rem]"
          >
            NŌMA
          </a>

          {/* Zone 2: Primary Navigation Links */}
          <nav
            aria-label="Primary navigation"
            className="hidden items-center gap-7 lg:flex xl:gap-9"
          >
            {NAV_ITEMS.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <a
                  key={item.id}
                  href={item.href}
                  onClick={(e) => {
                    e.preventDefault();
                    handleLinkClick(item.id);
                  }}
                  className={`relative py-1.5 text-[13px] font-medium tracking-[0.06em] whitespace-nowrap shrink-0 transition-colors duration-200 ${
                    isScrolled
                      ? isActive
                        ? 'text-[#171C18]'
                        : 'text-[#4C564E] hover:text-[#171C18]'
                      : isActive
                        ? 'text-white'
                        : 'text-white/80 hover:text-white'
                  }`}
                >
                  {item.label}
                  {isActive && (
                    <motion.span
                      layoutId="nav-active-underline"
                      transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
                      className={`absolute inset-x-0 -bottom-0.5 h-[1.5px] ${
                        isScrolled ? 'bg-[#243E2C]' : 'bg-white'
                      }`}
                    />
                  )}
                </a>
              );
            })}
          </nav>

          {/* Zone 3: Primary Action & Compact Mobile Trigger */}
          <div className="flex items-center gap-4 shrink-0">
            <button
              type="button"
              onClick={handleReserve}
              className={`hidden cursor-pointer px-5 py-2.5 text-[13px] font-medium tracking-[0.04em] whitespace-nowrap shrink-0 transition-colors duration-200 sm:inline-flex sm:items-center ${
                isScrolled
                  ? 'bg-[#243E2C] text-[#F6F7F5] hover:bg-[#182C1E]'
                  : 'border border-white/60 bg-white/10 text-white backdrop-blur-xs hover:border-white hover:bg-white hover:text-[#171C18]'
              }`}
            >
              Reserve a Table
            </button>

            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              aria-label="Open navigation menu"
              aria-expanded={mobileOpen}
              className={`inline-flex h-11 w-11 cursor-pointer items-center justify-center transition-colors lg:hidden ${
                isScrolled
                  ? 'text-[#171C18] hover:bg-[#171C18]/5'
                  : 'text-white hover:bg-white/10'
              }`}
            >
              <Menu className="h-5 w-5" strokeWidth={1.6} />
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Fullscreen Editorial Overlay */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
            className="fixed inset-0 z-50 flex flex-col justify-between bg-[#131A15] px-6 py-5 text-[#F6F7F5] lg:hidden"
            role="dialog"
            aria-modal="true"
            aria-label="Mobile navigation"
          >
            <div className="flex h-12 items-center justify-between border-b border-white/10 pb-4">
              <span className="font-editorial text-2xl tracking-[0.18em]">NŌMA</span>
              <button
                type="button"
                onClick={() => setMobileOpen(false)}
                aria-label="Close navigation menu"
                className="inline-flex h-11 w-11 cursor-pointer items-center justify-center text-[#F6F7F5]/80 transition-colors hover:text-white"
              >
                <X className="h-5 w-5" strokeWidth={1.6} />
              </button>
            </div>

            <nav aria-label="Mobile navigation links" className="my-auto flex flex-col gap-2 py-8">
              {NAV_ITEMS.map((item, idx) => (
                <motion.a
                  key={item.id}
                  href={item.href}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{
                    delay: 0.05 + idx * 0.04,
                    duration: 0.32,
                    ease: [0.16, 1, 0.3, 1],
                  }}
                  onClick={(e) => {
                    e.preventDefault();
                    handleLinkClick(item.id);
                  }}
                  className="group flex items-baseline justify-between border-b border-white/10 py-3.5"
                >
                  <span className="font-editorial text-3xl font-normal tracking-wide text-[#F6F7F5] transition-transform duration-200 group-hover:translate-x-1">
                    {item.label}
                  </span>
                  <span className="text-xs tracking-[0.14em] text-white/45">
                    0{idx + 1}
                  </span>
                </motion.a>
              ))}
            </nav>

            <div className="space-y-4 border-t border-white/10 pt-5 pb-2">
              <button
                type="button"
                onClick={handleReserve}
                className="w-full cursor-pointer bg-[#F6F7F5] px-6 py-3.5 text-sm font-medium tracking-[0.04em] text-[#171C18] transition-colors hover:bg-white"
              >
                Reserve a Table
              </button>
              <p className="text-xs tracking-wide text-white/55">
                Jl. Raya Sanggingan No. 88, Ubud · Open Daily 07:30 – 22:00
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
