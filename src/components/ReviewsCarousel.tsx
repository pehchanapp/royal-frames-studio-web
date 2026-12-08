import React, { useState } from 'react';
import { ChevronLeft, ChevronRight, ExternalLink, Star } from 'lucide-react';
import { STUDIO_PROFILE, STUDIO_REVIEWS } from '../data/studioData';

/**
 * Verified-style Google Reviews Carousel populated with Royal Candid client stories
 * and a direct link back to the studio's Google Business Profile.
 */
export const ReviewsCarousel: React.FC = () => {
  const [startIndex, setStartIndex] = useState(0);

  const total = STUDIO_REVIEWS.length;

  const handlePrev = () => {
    setStartIndex((prev) => (prev - 1 + total) % total);
  };

  const handleNext = () => {
    setStartIndex((prev) => (prev + 1) % total);
  };

  // Display 3 sequential cards on desktop, 1 on mobile via responsive CSS
  const visibleReviews = [
    STUDIO_REVIEWS[startIndex % total],
    STUDIO_REVIEWS[(startIndex + 1) % total],
    STUDIO_REVIEWS[(startIndex + 2) % total],
  ];

  return (
    <section
      id="reviews"
      aria-labelledby="reviews-heading"
      className="py-20 sm:py-24 lg:py-28 bg-[#FFFFFF] dark:bg-[#141418] border-y hairline-gold"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header Row */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="max-w-2xl">
            <p className="text-xs sm:text-sm font-medium tracking-[0.14em] text-[#9A7B1C] dark:text-[#D4AF37] mb-3">
              Verified Client Love · {STUDIO_PROFILE.googleRating} ★ on Google
            </p>
            <h2
              id="reviews-heading"
              className="font-editorial text-3xl sm:text-4xl lg:text-5xl font-medium tracking-tight text-[#18181B] dark:text-[#F8F7F4] text-balance"
            >
              Stories From Couples &amp; Families
            </h2>
            <p className="mt-3 text-sm sm:text-base text-[#52525B] dark:text-[#A1A1AA]">
              Rated {STUDIO_PROFILE.googleRating} out of 5 across{' '}
              {STUDIO_PROFILE.googleReviewCount} verified reviews from Jaipur, Sikar,
              and destination wedding clients.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={handlePrev}
                aria-label="Previous client reviews"
                className="w-11 h-11 inline-flex items-center justify-center rounded-sm border hairline-gold bg-[#F7F4EE] dark:bg-[#0B0B0D] text-[#18181B] dark:text-[#F8F7F4] hover:border-[#9A7B1C] dark:hover:border-[#D4AF37] transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4AF37]"
              >
                <ChevronLeft className="w-4 h-4" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={handleNext}
                aria-label="Next client reviews"
                className="w-11 h-11 inline-flex items-center justify-center rounded-sm border hairline-gold bg-[#F7F4EE] dark:bg-[#0B0B0D] text-[#18181B] dark:text-[#F8F7F4] hover:border-[#9A7B1C] dark:hover:border-[#D4AF37] transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4AF37]"
              >
                <ChevronRight className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>

            <a
              href={STUDIO_PROFILE.googleProfileUrl}
              target="_blank"
              rel="noopener noreferrer nofollow"
              className="inline-flex items-center gap-2 px-5 py-3 text-sm font-semibold rounded-sm bg-[#D4AF37] text-[#0B0B0D] hover:bg-[#E1BE4C] transition-colors whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4AF37]"
            >
              <span>View &amp; Leave a Google Review</span>
              <ExternalLink className="w-4 h-4" aria-hidden="true" />
            </a>
          </div>
        </div>

        {/* Review Cards */}
        <div
          data-testid="reviews-grid"
          className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8"
        >
          {visibleReviews.map((review, index) => (
            <article
              key={`${review.id}-${startIndex}`}
              className={`flex flex-col justify-between p-7 rounded-sm bg-[#F7F4EE] dark:bg-[#0B0B0D] border hairline-gold ${
                index > 0 ? 'hidden md:flex' : 'flex'
              }`}
            >
              <div>
                <div className="flex items-center justify-between gap-3">
                  <div
                    className="flex items-center gap-1"
                    aria-label={`${review.rating} out of 5 stars`}
                  >
                    {Array.from({ length: review.rating }).map((_, i) => (
                      <Star
                        key={i}
                        className="w-4 h-4 fill-[#D4AF37] text-[#D4AF37]"
                        aria-hidden="true"
                      />
                    ))}
                  </div>
                  <span className="text-xs text-[#71717A] dark:text-[#A1A1AA]">
                    {review.verifiedSource} · {review.dateLabel}
                  </span>
                </div>

                <blockquote className="mt-5 text-sm sm:text-[15px] text-[#27272A] dark:text-[#E4E4E7] leading-relaxed">
                  &ldquo;{review.quote}&rdquo;
                </blockquote>
              </div>

              <div className="mt-7 pt-5 border-t hairline-gold flex items-center gap-3.5">
                <div
                  aria-hidden="true"
                  className="w-10 h-10 rounded-full bg-[#D4AF37]/15 border hairline-gold text-[#9A7B1C] dark:text-[#D4AF37] font-editorial font-semibold text-sm flex items-center justify-center shrink-0"
                >
                  {review.initials}
                </div>
                <div className="min-w-0">
                  <p className="text-sm font-semibold text-[#18181B] dark:text-[#F8F7F4] truncate">
                    {review.author}
                  </p>
                  <p className="text-xs text-[#52525B] dark:text-[#A1A1AA] truncate">
                    {review.eventType} · {review.location}
                  </p>
                </div>
              </div>
            </article>
          ))}
        </div>

        {/* Pagination Dots */}
        <div
          className="mt-8 flex items-center justify-center gap-2"
          aria-label="Review carousel pagination"
        >
          {STUDIO_REVIEWS.map((rev, idx) => (
            <button
              key={rev.id}
              type="button"
              onClick={() => setStartIndex(idx)}
              aria-label={`Show review starting with ${rev.author}`}
              aria-current={idx === startIndex ? 'true' : undefined}
              className={`h-1.5 rounded-full transition-all cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4AF37] ${
                idx === startIndex
                  ? 'w-8 bg-[#D4AF37]'
                  : 'w-2.5 bg-[#18181B]/20 dark:bg-white/25 hover:bg-[#D4AF37]/60'
              }`}
            />
          ))}
        </div>
      </div>
    </section>
  );
};
