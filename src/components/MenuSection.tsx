import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { ArrowUpRight, BookOpen, X } from 'lucide-react';
import {
  formatIdr,
  MENU_CATEGORIES,
  MENU_ITEMS,
  MenuCategory,
  MenuItem,
} from '../data/nomaData';
import { EditorialImage } from './EditorialImage';

interface MenuSectionProps {
  onReserveClick: () => void;
}

export function MenuSection({ onReserveClick }: MenuSectionProps) {
  const [activeCategory, setActiveCategory] = useState<MenuCategory>('Signature Coffee');
  const [selectedDishId, setSelectedDishId] = useState<string>(MENU_ITEMS[0].id);
  const [fullMenuOpen, setFullMenuOpen] = useState(false);
  const prefersReducedMotion = useReducedMotion();

  const categoryItems = MENU_ITEMS.filter((item) => item.category === activeCategory);
  const highlightedDish: MenuItem =
    categoryItems.find((item) => item.id === selectedDishId) || categoryItems[0];

  const handleCategoryChange = (category: MenuCategory) => {
    setActiveCategory(category);
    const firstInCategory = MENU_ITEMS.find((item) => item.category === category);
    if (firstInCategory) {
      setSelectedDishId(firstInCategory.id);
    }
  };

  useEffect(() => {
    if (!fullMenuOpen) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setFullMenuOpen(false);
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [fullMenuOpen]);

  return (
    <section
      id="menu"
      aria-labelledby="menu-heading"
      className="bg-[#F6F7F5] py-24 md:py-36"
    >
      <div className="mx-auto max-w-[1360px] px-6 md:px-10">
        {/* Editorial Header */}
        <div className="flex flex-col justify-between gap-8 border-b border-[#171C18]/10 pb-10 lg:flex-row lg:items-end">
          <div>
            <p className="text-xs font-medium tracking-[0.22em] text-[#6D776F]">
              SIGNATURE MENU
            </p>
            <h2
              id="menu-heading"
              className="mt-4 font-editorial text-[clamp(2.35rem,4.4vw,4rem)] font-normal leading-[1.06] tracking-[-0.015em] text-[#171C18]"
            >
              Thoughtfully Crafted,
              <br />
              <span className="italic">Naturally Inspired.</span>
            </h2>
          </div>

          <p className="max-w-md text-[15px] leading-[1.75] text-[#4C564E]">
            Seasonal Balinese harvests, single-origin Indonesian coffee lots, and
            slow-fermented sourdough prepared fresh each morning. Prices are
            listed in Indonesian Rupiah.
          </p>
        </div>

        {/* Category Filter Tabs */}
        <div
          role="tablist"
          aria-label="Menu categories"
          className="mt-8 flex items-center gap-2 overflow-x-auto pb-2"
        >
          {MENU_CATEGORIES.map((category) => {
            const isActive = category === activeCategory;
            return (
              <button
                key={category}
                role="tab"
                type="button"
                aria-selected={isActive}
                onClick={() => handleCategoryChange(category)}
                className={`cursor-pointer px-4 py-2.5 text-[13px] font-medium tracking-[0.03em] whitespace-nowrap shrink-0 transition-colors duration-200 ${
                  isActive
                    ? 'bg-[#243E2C] text-[#FCFDFB]'
                    : 'bg-transparent text-[#4C564E] hover:bg-[#ECEFE9] hover:text-[#171C18]'
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>

        {/* Asymmetrical Editorial Culinary Showcase */}
        <div className="mt-12 grid grid-cols-1 items-start gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Left: Featured Editorial Food Photography */}
          <div className="lg:col-span-5 lg:sticky lg:top-28">
            <AnimatePresence mode="wait">
              <motion.div
                key={highlightedDish.id}
                initial={prefersReducedMotion ? false : { opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={prefersReducedMotion ? undefined : { opacity: 0, y: -8 }}
                transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
              >
                <EditorialImage
                  src={highlightedDish.image}
                  alt={highlightedDish.imageAlt}
                  className="aspect-[4/3.6] w-full"
                  fallbackTitle={highlightedDish.name}
                />

                <div className="mt-5 flex items-baseline justify-between gap-4 border-b border-[#171C18]/10 pb-4">
                  <div>
                    <p className="text-xs tracking-[0.06em] text-[#6D776F]">
                      Featured Selection · {highlightedDish.category}
                    </p>
                    <h3 className="mt-1 font-editorial text-2xl font-normal text-[#171C18]">
                      {highlightedDish.name}
                    </h3>
                  </div>
                  <span className="tabular-price text-sm font-medium text-[#243E2C] whitespace-nowrap shrink-0">
                    {formatIdr(highlightedDish.priceIdr)}
                  </span>
                </div>

                <p className="mt-3 text-sm leading-[1.7] text-[#4C564E]">
                  {highlightedDish.originNote}
                </p>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Right: Refined Architectural Menu Ledger */}
          <div className="lg:col-span-7">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeCategory}
                initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={prefersReducedMotion ? undefined : { opacity: 0 }}
                transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
                className="divide-y divide-[#171C18]/10 border-t border-[#171C18]/10"
              >
                {categoryItems.map((item) => {
                  const isSelected = item.id === highlightedDish.id;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => setSelectedDishId(item.id)}
                      onMouseEnter={() => setSelectedDishId(item.id)}
                      className={`group flex w-full cursor-pointer flex-col gap-3 py-7 text-left transition-colors duration-200 sm:flex-row sm:items-start sm:justify-between sm:gap-8 ${
                        isSelected
                          ? 'bg-[#ECEFE9]/75 px-4 -mx-4 sm:px-5 sm:-mx-5'
                          : 'hover:bg-[#ECEFE9]/45 hover:px-4 hover:-mx-4 sm:hover:px-5 sm:hover:-mx-5'
                      }`}
                    >
                      <div className="max-w-xl">
                        <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
                          <h3 className="font-editorial text-[1.65rem] font-normal leading-snug text-[#171C18]">
                            {item.name}
                          </h3>
                        </div>
                        <p className="mt-2 text-sm leading-[1.7] text-[#4C564E]">
                          {item.description}
                        </p>
                        <p className="mt-2.5 text-xs tracking-[0.05em] text-[#6D776F]">
                          {item.originNote}
                        </p>
                      </div>

                      <div className="flex items-center justify-between sm:flex-col sm:items-end sm:gap-2">
                        <span className="tabular-price text-[15px] font-medium tracking-wide text-[#171C18] whitespace-nowrap shrink-0">
                          {formatIdr(item.priceIdr)}
                        </span>
                        <span
                          className={`text-xs tracking-[0.06em] transition-opacity duration-200 ${
                            isSelected
                              ? 'text-[#243E2C] opacity-100'
                              : 'text-[#6D776F] opacity-0 group-hover:opacity-100'
                          }`}
                        >
                          Viewing
                        </span>
                      </div>
                    </button>
                  );
                })}
              </motion.div>
            </AnimatePresence>

            {/* Menu Footer Actions */}
            <div className="mt-10 flex flex-wrap items-center justify-between gap-4 border-t border-[#171C18]/10 pt-8">
              <p className="text-xs leading-relaxed text-[#6D776F]">
                Prices exclude 10% government tax and 7% service charge. Plant-based
                and gluten-free adaptations available upon request.
              </p>

              <button
                type="button"
                onClick={() => setFullMenuOpen(true)}
                className="inline-flex cursor-pointer items-center gap-2.5 bg-[#243E2C] px-6 py-3.5 text-[13px] font-medium tracking-[0.04em] text-[#FCFDFB] whitespace-nowrap shrink-0 transition-colors duration-200 hover:bg-[#182C1E]"
              >
                <BookOpen className="h-4 w-4" strokeWidth={1.6} />
                <span>Explore Full Menu</span>
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Full Menu Editorial Overlay Modal */}
      <AnimatePresence>
        {fullMenuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#131A15]/75 p-4 backdrop-blur-xs md:p-8"
            role="dialog"
            aria-modal="true"
            aria-labelledby="full-menu-modal-title"
            onClick={() => setFullMenuOpen(false)}
          >
            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              exit={prefersReducedMotion ? undefined : { opacity: 0, y: 12 }}
              transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="flex max-h-[88vh] w-full max-w-4xl flex-col overflow-hidden bg-[#FCFDFB] text-[#171C18]"
            >
              <div className="flex items-center justify-between border-b border-[#171C18]/10 px-6 py-5 md:px-10">
                <div>
                  <p className="text-xs tracking-[0.2em] text-[#6D776F]">
                    NŌMA GARDEN · SEASONAL TABLE
                  </p>
                  <h3
                    id="full-menu-modal-title"
                    className="mt-1 font-editorial text-3xl font-normal text-[#171C18]"
                  >
                    Complete Culinary &amp; Beverage Ledger
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => setFullMenuOpen(false)}
                  aria-label="Close full menu"
                  className="inline-flex h-11 w-11 cursor-pointer items-center justify-center text-[#4C564E] transition-colors hover:bg-[#ECEFE9] hover:text-[#171C18]"
                >
                  <X className="h-5 w-5" strokeWidth={1.6} />
                </button>
              </div>

              <div className="overflow-y-auto px-6 py-8 md:px-10">
                <div className="space-y-12">
                  {MENU_CATEGORIES.map((category, idx) => {
                    const items = MENU_ITEMS.filter((i) => i.category === category);
                    return (
                      <div key={category}>
                        <div className="flex items-baseline justify-between border-b border-[#171C18]/15 pb-3">
                          <h4 className="font-editorial text-2xl font-normal text-[#171C18]">
                            0{idx + 1}. {category}
                          </h4>
                          <span className="text-xs tracking-[0.08em] text-[#6D776F]">
                            {items.length} selections
                          </span>
                        </div>
                        <div className="mt-4 grid grid-cols-1 gap-x-10 gap-y-6 md:grid-cols-2">
                          {items.map((item) => (
                            <div key={item.id} className="space-y-1.5">
                              <div className="flex items-baseline justify-between gap-4">
                                <span className="font-editorial text-xl text-[#171C18]">
                                  {item.name}
                                </span>
                                <span className="tabular-price text-sm font-medium text-[#243E2C] whitespace-nowrap shrink-0">
                                  {formatIdr(item.priceIdr)}
                                </span>
                              </div>
                              <p className="text-xs leading-[1.65] text-[#4C564E]">
                                {item.description}
                              </p>
                              <p className="text-[11px] tracking-[0.05em] text-[#6D776F]">
                                {item.originNote}
                              </p>
                            </div>
                          ))}
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-4 border-t border-[#171C18]/10 bg-[#F6F7F5] px-6 py-4 md:px-10">
                <span className="text-xs text-[#6D776F]">
                  All prices in Indonesian Rupiah (IDR) · Subject to tax &amp; service
                </span>
                <button
                  type="button"
                  onClick={() => {
                    setFullMenuOpen(false);
                    onReserveClick();
                  }}
                  className="inline-flex cursor-pointer items-center gap-2 bg-[#243E2C] px-5 py-2.5 text-xs font-medium tracking-[0.05em] text-[#FCFDFB] whitespace-nowrap shrink-0 transition-colors hover:bg-[#182C1E]"
                >
                  <span>Reserve a Table</span>
                  <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.6} />
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
