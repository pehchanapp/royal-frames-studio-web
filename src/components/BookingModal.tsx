import React, { useEffect } from 'react';
import { X } from 'lucide-react';
import { STUDIO_PROFILE } from '../data/studioData';
import { BookingForm } from './BookingForm';

interface BookingModalProps {
  isOpen: boolean;
  presetCategory?: string;
  lastSubmittedAt: number | null;
  onSubmissionRecorded: (timestamp: number) => void;
  onClose: () => void;
}

/**
 * Interactive Booking Modal opened from Navbar CTA, Services cards, or Portfolio Lightbox.
 */
export const BookingModal: React.FC<BookingModalProps> = ({
  isOpen,
  presetCategory,
  lastSubmittedAt,
  onSubmissionRecorded,
  onClose,
}) => {
  useEffect(() => {
    if (!isOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="booking-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/80 backdrop-blur-sm overflow-y-auto"
    >
      <div className="relative w-full max-w-2xl rounded-sm bg-[#F7F4EE] dark:bg-[#141418] border hairline-gold shadow-2xl p-6 sm:p-8 my-auto">
        <div className="flex items-start justify-between gap-4 pb-5 mb-6 border-b hairline-gold">
          <div>
            <p className="text-xs font-medium tracking-[0.14em] text-[#9A7B1C] dark:text-[#D4AF37]">
              {STUDIO_PROFILE.name} · {STUDIO_PROFILE.city}
            </p>
            <h2
              id="booking-modal-title"
              className="mt-1 font-editorial text-2xl sm:text-3xl font-medium text-[#18181B] dark:text-[#F8F7F4]"
            >
              Reserve Your Shoot Date
            </h2>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close booking dialog"
            className="w-10 h-10 inline-flex items-center justify-center rounded-sm border hairline-gold text-[#18181B] dark:text-[#F8F7F4] hover:border-[#D4AF37] hover:text-[#9A7B1C] dark:hover:text-[#D4AF37] transition-colors cursor-pointer shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4AF37]"
          >
            <X className="w-5 h-5" aria-hidden="true" />
          </button>
        </div>

        <BookingForm
          presetCategory={presetCategory}
          lastSubmittedAt={lastSubmittedAt}
          onSubmissionRecorded={onSubmissionRecorded}
          compact
        />
      </div>
    </div>
  );
};
