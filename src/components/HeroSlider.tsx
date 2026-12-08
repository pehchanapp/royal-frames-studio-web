import React, { useEffect, useState } from 'react';
import { ArrowRight, ChevronLeft, ChevronRight, Pause, Play } from 'lucide-react';
import { HERO_SLIDES } from '../data/studioData';
import { ProtectedImage } from './ProtectedImage';

interface HeroSliderProps {
  onOpenBooking: (presetCategory?: string) => void;
}

/**
 * Full-bleed cinematic 3-slide hero carousel with smooth crossfade,
 * subtle Ken Burns zoom, editorial typography, and dual CTAs.
 */
export const HeroSlider: React.FC<HeroSliderProps> = ({ onOpenBooking }) => {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  useEffect(() => {
    if (isPaused) return;
    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 6500);
    return () => window.clearInterval(timer);
  }, [isPaused]);

  const currentSlide = HERO_SLIDES[activeIndex];

  const handlePrev = () => {
    setActiveIndex((prev) => (prev - 1 + HERO_SLIDES.length) % HERO_SLIDES.length);
  };

  const handleNext = () => {
    setActiveIndex((prev) => (prev + 1) % HERO_SLIDES.length);
  };

  return (
    <section
      id="home"
      aria-label="Featured Studio Showcase"
      className="relative min-h-[88vh] lg:min-h-[92vh] w-full overflow-hidden bg-[#0B0B0D] flex items-end"
    >
      {/* Crossfading Full-Bleed Slides */}
      {HERO_SLIDES.map((slide, index) => {
        const isActive = index === activeIndex;
        return (
          <div
            key={slide.id}
            aria-hidden={!isActive}
            className={`absolute inset-0 transition-opacity duration-700 ease-out ${
              isActive ? 'opacity-100 z-[1]' : 'opacity-0 pointer-events-none z-0'
            }`}
          >
            <ProtectedImage
              src={slide.image}
              alt={slide.alt}
              loading="eager"
              fetchPriority={index === 0 ? 'high' : 'auto'}
              fallbackTitle={slide.headline}
              className={`w-full h-full object-cover object-[center_22%] ${
                isActive && !isPaused ? 'animate-ken-burns' : ''
              }`}
            />
            {/* Measured multi-stop editorial contrast scrim for guaranteed WCAG AA legibility */}
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-t from-[#0B0B0D] via-[#0B0B0D]/45 to-[#0B0B0D]/25"
            />
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-r from-[#0B0B0D]/80 via-[#0B0B0D]/25 to-transparent"
            />
          </div>
        );
      })}

      {/* Editorial Foreground Content */}
      <div className="relative z-10 max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 pt-36 pb-10 sm:pb-14 lg:pb-16">
        <div className="max-w-xl lg:max-w-2xl">
          <p className="text-xs sm:text-sm font-medium tracking-[0.14em] text-[#D4AF37] mb-3.5">
            {currentSlide.kicker}
          </p>

          <h1
            className="font-editorial text-[#F8F7F4] font-medium leading-[1.08] tracking-tight text-balance"
            style={{ fontSize: 'clamp(2.2rem, 3.6vw, 3.55rem)' }}
          >
            {currentSlide.headline}
          </h1>

          <p className="mt-4 text-sm sm:text-base text-[#E4E4E7] max-w-xl leading-relaxed">
            {currentSlide.subheadline}
          </p>

          {/* Dual CTAs */}
          <div className="mt-8 flex flex-wrap items-center gap-4">
            <a
              href="#portfolio"
              className="inline-flex items-center gap-2.5 px-6 py-3.5 text-sm font-semibold rounded-sm bg-[#D4AF37] text-[#0B0B0D] hover:bg-[#E1BE4C] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-offset-[#0B0B0D] focus-visible:ring-[#D4AF37]"
            >
              <span>Explore Portfolio</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </a>

            <button
              type="button"
              onClick={() => onOpenBooking()}
              className="inline-flex items-center justify-center px-6 py-3.5 text-sm font-semibold rounded-sm border border-[#F8F7F4]/35 text-[#F8F7F4] bg-black/25 backdrop-blur-sm hover:border-[#D4AF37] hover:text-[#D4AF37] transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4AF37]"
            >
              Get a Quote
            </button>
          </div>
        </div>

        {/* Bottom Slider Controls & Quiet Location Credit */}
        <div className="mt-12 pt-6 border-t border-white/15 flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-3 text-xs sm:text-sm text-[#D4D4D8]">
            <span className="tabular-nums font-medium text-[#D4AF37]">
              0{activeIndex + 1} / 0{HERO_SLIDES.length}
            </span>
            <span aria-hidden="true">·</span>
            <span>{currentSlide.locationLabel}</span>
          </div>

          <div className="flex items-center gap-3">
            {/* Slide Selector Bars */}
            <div className="flex items-center gap-2" role="tablist" aria-label="Hero slides">
              {HERO_SLIDES.map((slide, idx) => (
                <button
                  key={slide.id}
                  type="button"
                  role="tab"
                  aria-selected={idx === activeIndex}
                  aria-label={`View slide ${idx + 1}: ${slide.headline}`}
                  onClick={() => setActiveIndex(idx)}
                  className={`h-1.5 rounded-full transition-all cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4AF37] ${
                    idx === activeIndex
                      ? 'w-10 bg-[#D4AF37]'
                      : 'w-4 bg-white/30 hover:bg-white/55'
                  }`}
                />
              ))}
            </div>

            <div className="flex items-center gap-1.5 ml-2">
              <button
                type="button"
                onClick={handlePrev}
                aria-label="Previous hero slide"
                className="w-10 h-10 inline-flex items-center justify-center rounded-sm border border-white/20 text-[#F8F7F4] hover:border-[#D4AF37] hover:text-[#D4AF37] transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4AF37]"
              >
                <ChevronLeft className="w-4 h-4" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={handleNext}
                aria-label="Next hero slide"
                className="w-10 h-10 inline-flex items-center justify-center rounded-sm border border-white/20 text-[#F8F7F4] hover:border-[#D4AF37] hover:text-[#D4AF37] transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4AF37]"
              >
                <ChevronRight className="w-4 h-4" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() => setIsPaused((p) => !p)}
                aria-label={isPaused ? 'Resume slideshow' : 'Pause slideshow'}
                className="w-10 h-10 inline-flex items-center justify-center rounded-sm border border-white/20 text-[#F8F7F4] hover:border-[#D4AF37] hover:text-[#D4AF37] transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4AF37]"
              >
                {isPaused ? (
                  <Play className="w-3.5 h-3.5" aria-hidden="true" />
                ) : (
                  <Pause className="w-3.5 h-3.5" aria-hidden="true" />
                )}
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
