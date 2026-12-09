import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { ArrowUpRight, ChevronLeft, ChevronRight, Search, X } from 'lucide-react';
import {
  PORTFOLIO_CATEGORIES,
  PORTFOLIO_ITEMS,
  type PortfolioCategory,
  type PortfolioItem,
} from '../data/studioData';
import { sanitizeSearchQuery } from '../utils/security';
import { ProtectedImage } from './ProtectedImage';

interface PortfolioGalleryProps {
  onBookSimilar: (category: string) => void;
}

/**
 * Filterable Masonry Portfolio Gallery with XSS-safe search filtering
 * and a Full-Screen Keyboard & Swipe Lightbox Modal.
 */
export const PortfolioGallery: React.FC<PortfolioGalleryProps> = ({
  onBookSimilar,
}) => {
  const [selectedCategory, setSelectedCategory] =
    useState<PortfolioCategory>('All Work');
  const [rawQuery, setRawQuery] = useState('');
  const [activeLightboxId, setActiveLightboxId] = useState<string | null>(null);
  const touchStartX = useRef<number | null>(null);

  const sanitizedQuery = useMemo(() => sanitizeSearchQuery(rawQuery), [rawQuery]);

  const filteredItems = useMemo(() => {
    const q = sanitizedQuery.toLowerCase();
    return PORTFOLIO_ITEMS.filter((item) => {
      const matchesCat =
        selectedCategory === 'All Work' || item.category === selectedCategory;
      if (!matchesCat) return false;
      if (!q) return true;
      return (
        item.title.toLowerCase().includes(q) ||
        item.category.toLowerCase().includes(q) ||
        item.location.toLowerCase().includes(q) ||
        item.story.toLowerCase().includes(q)
      );
    });
  }, [selectedCategory, sanitizedQuery]);

  const activeLightboxIndex = useMemo(() => {
    if (!activeLightboxId) return -1;
    return filteredItems.findIndex((item) => item.id === activeLightboxId);
  }, [activeLightboxId, filteredItems]);

  const activeLightboxItem: PortfolioItem | null =
    activeLightboxIndex >= 0 ? filteredItems[activeLightboxIndex] : null;

  const navigateLightbox = useCallback(
    (direction: -1 | 1) => {
      if (filteredItems.length === 0 || activeLightboxIndex < 0) return;
      const nextIndex =
        (activeLightboxIndex + direction + filteredItems.length) %
        filteredItems.length;
      setActiveLightboxId(filteredItems[nextIndex].id);
    },
    [activeLightboxIndex, filteredItems]
  );

  // Keyboard navigation & body scroll lock when Lightbox is open
  useEffect(() => {
    if (!activeLightboxItem) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setActiveLightboxId(null);
      if (e.key === 'ArrowRight') navigateLightbox(1);
      if (e.key === 'ArrowLeft') navigateLightbox(-1);
    };

    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [activeLightboxItem, navigateLightbox]);

  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.touches[0]?.clientX ?? null;
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (touchStartX.current === null) return;
    const endX = e.changedTouches[0]?.clientX ?? touchStartX.current;
    const delta = endX - touchStartX.current;
    if (Math.abs(delta) > 45) {
      navigateLightbox(delta < 0 ? 1 : -1);
    }
    touchStartX.current = null;
  };

  return (
    <section
      id="portfolio"
      aria-labelledby="portfolio-heading"
      className="py-20 sm:py-24 lg:py-28 bg-[#F7F4EE] dark:bg-[#0B0B0D]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-10 border-b hairline-gold">
          <div className="max-w-2xl">
            <p className="text-xs sm:text-sm font-medium tracking-[0.14em] text-[#9A7B1C] dark:text-[#D4AF37] mb-3">
              Curated Archive · 2025 – 2026
            </p>
            <h2
              id="portfolio-heading"
              className="font-editorial text-3xl sm:text-4xl lg:text-5xl font-medium tracking-tight text-[#18181B] dark:text-[#F8F7F4] text-balance"
            >
              Selected Works &amp; Visual Stories
            </h2>
          </div>

          {/* Sanitized Search Input */}
          <div className="w-full lg:w-72">
            <label htmlFor="portfolio-search" className="sr-only">
              Filter portfolio by keyword or location
            </label>
            <div className="relative">
              <Search
                className="w-4 h-4 text-[#71717A] dark:text-[#A1A1AA] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
                aria-hidden="true"
              />
              <input
                id="portfolio-search"
                type="search"
                value={rawQuery}
                onChange={(e) => setRawQuery(e.target.value)}
                maxLength={60}
                placeholder="Filter portfolio by keyword or location"
                className="w-full pl-10 pr-4 py-2.5 text-sm rounded-sm bg-[#FFFFFF] dark:bg-[#141418] text-[#18181B] dark:text-[#F8F7F4] placeholder:text-[#71717A] dark:placeholder:text-[#A1A1AA] border hairline-gold focus:outline-none focus:ring-2 focus:ring-[#D4AF37]"
              />
            </div>
          </div>
        </div>

        {/* Interactive Category Filter Tabs */}
        <div
          role="tablist"
          aria-label="Filter gallery by photography category"
          className="mt-8 flex items-center gap-2 overflow-x-auto pb-2"
        >
          {PORTFOLIO_CATEGORIES.map((category) => {
            const isActive = selectedCategory === category;
            return (
              <button
                key={category}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setSelectedCategory(category)}
                className={`px-4 py-2.5 text-xs sm:text-sm font-medium rounded-sm whitespace-nowrap shrink-0 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4AF37] ${
                  isActive
                    ? 'bg-[#D4AF37] text-[#0B0B0D] font-semibold'
                    : 'bg-[#FFFFFF] dark:bg-[#141418] text-[#3F3F46] dark:text-[#D4D4D8] border hairline-gold hover:border-[#9A7B1C] dark:hover:border-[#D4AF37]'
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>

        {/* Masonry Gallery Grid */}
        {filteredItems.length === 0 ? (
          <div className="mt-12 py-16 px-6 text-center rounded-sm bg-[#FFFFFF] dark:bg-[#141418] border hairline-gold">
            <p className="font-editorial text-xl text-[#18181B] dark:text-[#F8F7F4]">
              No frames match &ldquo;{sanitizedQuery}&rdquo;
            </p>
            <p className="mt-2 text-sm text-[#52525B] dark:text-[#A1A1AA]">
              Try clearing your search or switching back to All Work.
            </p>
            <button
              type="button"
              onClick={() => {
                setRawQuery('');
                setSelectedCategory('All Work');
              }}
              className="mt-5 px-5 py-2.5 text-sm font-semibold rounded-sm bg-[#D4AF37] text-[#0B0B0D] hover:bg-[#E1BE4C] transition-colors cursor-pointer"
            >
              Reset Gallery Filters
            </button>
          </div>
        ) : (
          <div
            data-testid="portfolio-grid"
            className="mt-10 columns-1 sm:columns-2 lg:columns-3 gap-6"
          >
            {filteredItems.map((item) => (
              <article
                key={item.id}
                className="mb-6 break-inside-avoid group relative overflow-hidden rounded-sm bg-[#FFFFFF] dark:bg-[#141418] border hairline-gold"
              >
                <button
                  type="button"
                  onClick={() => setActiveLightboxId(item.id)}
                  aria-label={`Inspect ${item.title} in ${item.category} lightbox`}
                  className="block w-full text-left cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4AF37]"
                >
                  <div className={`relative w-full overflow-hidden ${item.aspectClass}`}>
                    <ProtectedImage
                      src={item.image}
                      alt={item.alt}
                      fallbackTitle={item.title}
                      className={`w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.04] ${
                        item.imageClassName ?? ''
                      }`}
                    />
                    <div
                      aria-hidden="true"
                      className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/15 to-transparent opacity-80 group-hover:opacity-95 transition-opacity"
                    />
                    <div className="absolute inset-x-0 bottom-0 p-5 flex items-end justify-between gap-3">
                      <div>
                        <p className="text-xs text-[#D4AF37] font-medium">
                          {item.category} · {item.year}
                        </p>
                        <h3 className="mt-1 font-editorial text-lg sm:text-xl text-[#F8F7F4] leading-snug">
                          {item.title}
                        </h3>
                        <p className="mt-0.5 text-xs text-[#D4D4D8]">
                          {item.location}
                        </p>
                      </div>
                      <span
                        aria-hidden="true"
                        className="w-9 h-9 rounded-full border border-white/30 bg-black/35 text-[#F8F7F4] flex items-center justify-center shrink-0 group-hover:border-[#D4AF37] group-hover:text-[#D4AF37] transition-colors"
                      >
                        <ArrowUpRight className="w-4 h-4" />
                      </span>
                    </div>
                  </div>
                </button>
              </article>
            ))}
          </div>
        )}
      </div>

      {/* Full-Screen Lightbox Modal */}
      {activeLightboxItem && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`Lightbox preview: ${activeLightboxItem.title}`}
          onTouchStart={handleTouchStart}
          onTouchEnd={handleTouchEnd}
          className="fixed inset-0 z-50 bg-[#0B0B0D]/95 backdrop-blur-md flex flex-col justify-between p-4 sm:p-6 lg:p-8"
        >
          {/* Top Bar */}
          <div className="flex items-center justify-between gap-4 max-w-6xl w-full mx-auto">
            <div className="text-xs sm:text-sm text-[#D4D4D8] flex items-center gap-2.5">
              <span className="text-[#D4AF37] font-medium">
                {activeLightboxItem.category}
              </span>
              <span aria-hidden="true">·</span>
              <span className="tabular-nums">
                {activeLightboxIndex + 1} / {filteredItems.length}
              </span>
            </div>

            <button
              type="button"
              onClick={() => setActiveLightboxId(null)}
              aria-label="Close lightbox"
              className="w-11 h-11 inline-flex items-center justify-center rounded-sm border border-white/20 text-[#F8F7F4] hover:border-[#D4AF37] hover:text-[#D4AF37] transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4AF37]"
            >
              <X className="w-5 h-5" aria-hidden="true" />
            </button>
          </div>

          {/* Center Photo & Prev/Next Controls */}
          <div className="relative flex-1 min-h-0 flex items-center justify-center my-4 max-w-6xl w-full mx-auto">
            {filteredItems.length > 1 && (
              <button
                type="button"
                onClick={() => navigateLightbox(-1)}
                aria-label="Previous photograph"
                className="hidden sm:inline-flex w-12 h-12 items-center justify-center rounded-sm border border-white/20 bg-black/50 text-[#F8F7F4] hover:border-[#D4AF37] hover:text-[#D4AF37] transition-colors shrink-0 mr-4 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4AF37]"
              >
                <ChevronLeft className="w-5 h-5" aria-hidden="true" />
              </button>
            )}

            <div className="relative max-h-[65vh] sm:max-h-[70vh] w-full flex items-center justify-center overflow-hidden">
              <ProtectedImage
                src={activeLightboxItem.image}
                alt={activeLightboxItem.alt}
                fallbackTitle={activeLightboxItem.title}
                loading="eager"
                className={`max-h-[65vh] sm:max-h-[70vh] w-auto max-w-full object-contain rounded-sm border border-white/10 ${
                  activeLightboxItem.imageClassName ?? ''
                }`}
              />
            </div>

            {filteredItems.length > 1 && (
              <button
                type="button"
                onClick={() => navigateLightbox(1)}
                aria-label="Next photograph"
                className="hidden sm:inline-flex w-12 h-12 items-center justify-center rounded-sm border border-white/20 bg-black/50 text-[#F8F7F4] hover:border-[#D4AF37] hover:text-[#D4AF37] transition-colors shrink-0 ml-4 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4AF37]"
              >
                <ChevronRight className="w-5 h-5" aria-hidden="true" />
              </button>
            )}
          </div>

          {/* Bottom Metadata & Book Similar Shoot Action */}
          <div className="max-w-6xl w-full mx-auto pt-4 border-t border-white/15 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div className="max-w-2xl">
              <h3 className="font-editorial text-xl sm:text-2xl text-[#F8F7F4]">
                {activeLightboxItem.title}
              </h3>
              <p className="mt-1 text-sm text-[#D4D4D8] leading-relaxed">
                {activeLightboxItem.story}
              </p>
              <p className="mt-2 text-xs text-[#A1A1AA] tabular-nums">
                {activeLightboxItem.location} · {activeLightboxItem.exif}
              </p>
            </div>

            <div className="flex items-center gap-3 shrink-0">
              {filteredItems.length > 1 && (
                <div className="flex sm:hidden items-center gap-2">
                  <button
                    type="button"
                    onClick={() => navigateLightbox(-1)}
                    aria-label="Previous photograph"
                    className="w-11 h-11 inline-flex items-center justify-center rounded-sm border border-white/20 text-[#F8F7F4]"
                  >
                    <ChevronLeft className="w-5 h-5" aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    onClick={() => navigateLightbox(1)}
                    aria-label="Next photograph"
                    className="w-11 h-11 inline-flex items-center justify-center rounded-sm border border-white/20 text-[#F8F7F4]"
                  >
                    <ChevronRight className="w-5 h-5" aria-hidden="true" />
                  </button>
                </div>
              )}

              <button
                type="button"
                onClick={() => {
                  const cat = activeLightboxItem.bookingCategory;
                  setActiveLightboxId(null);
                  onBookSimilar(cat);
                }}
                className="px-5 py-3 text-sm font-semibold rounded-sm bg-[#D4AF37] text-[#0B0B0D] hover:bg-[#E1BE4C] transition-colors whitespace-nowrap cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4AF37]"
              >
                Book Similar Shoot
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
