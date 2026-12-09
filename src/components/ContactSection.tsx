import React from 'react';
import { Clock, ExternalLink, Mail, MapPin, Phone } from 'lucide-react';
import { STUDIO_PROFILE } from '../data/studioData';
import { BookingForm } from './BookingForm';

interface ContactSectionProps {
  presetCategory?: string;
  lastSubmittedAt: number | null;
  onSubmissionRecorded: (timestamp: number) => void;
}

/**
 * Interactive Booking & Quote Section paired with authentic Royal Candid studio details.
 */
export const ContactSection: React.FC<ContactSectionProps> = ({
  presetCategory,
  lastSubmittedAt,
  onSubmissionRecorded,
}) => {
  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="py-20 sm:py-24 lg:py-28 bg-[#F7F4EE] dark:bg-[#0B0B0D]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          {/* Left Studio Details Column */}
          <div className="lg:col-span-5 space-y-6">
            <div>
              <p className="text-xs sm:text-sm font-medium tracking-[0.14em] text-[#9A7B1C] dark:text-[#D4AF37] mb-3">
                Book Your Dates
              </p>
              <h2
                id="contact-heading"
                className="font-editorial text-3xl sm:text-4xl lg:text-[2.75rem] font-medium leading-[1.12] tracking-tight text-[#18181B] dark:text-[#F8F7F4] text-balance"
              >
                Let’s Craft Your Next Visual Story.
              </h2>
              <p className="mt-4 text-base text-[#52525B] dark:text-[#A1A1AA] leading-relaxed">
                Share your wedding dates, pre-wedding vision, or commercial brief.
                We accept limited wedding commissions each season to preserve
                hands-on craftsmanship for every couple.
              </p>
            </div>

            <div className="space-y-5 pt-4 border-t hairline-gold">
              <div className="flex items-start gap-3.5">
                <MapPin
                  className="w-5 h-5 text-[#9A7B1C] dark:text-[#D4AF37] shrink-0 mt-0.5"
                  aria-hidden="true"
                />
                <div>
                  <p className="text-sm font-semibold text-[#18181B] dark:text-[#F8F7F4]">
                    Jaipur Studio Address
                  </p>
                  <p className="mt-1 text-sm text-[#52525B] dark:text-[#A1A1AA] leading-relaxed">
                    {STUDIO_PROFILE.address}
                  </p>
                  <p className="mt-1 text-xs text-[#71717A] dark:text-[#A1A1AA]">
                    {STUDIO_PROFILE.secondaryBranch}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <Phone
                  className="w-5 h-5 text-[#9A7B1C] dark:text-[#D4AF37] shrink-0 mt-0.5"
                  aria-hidden="true"
                />
                <div>
                  <p className="text-sm font-semibold text-[#18181B] dark:text-[#F8F7F4]">
                    Phone &amp; WhatsApp Desk
                  </p>
                  <a
                    href={STUDIO_PROFILE.phoneHref}
                    className="mt-1 inline-block text-sm font-medium tabular-nums text-[#52525B] dark:text-[#D4D4D8] hover:text-[#9A7B1C] dark:hover:text-[#D4AF37] transition-colors"
                  >
                    {STUDIO_PROFILE.phoneDisplay}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <Mail
                  className="w-5 h-5 text-[#9A7B1C] dark:text-[#D4AF37] shrink-0 mt-0.5"
                  aria-hidden="true"
                />
                <div>
                  <p className="text-sm font-semibold text-[#18181B] dark:text-[#F8F7F4]">
                    Email Inquiries
                  </p>
                  <a
                    href={`mailto:${STUDIO_PROFILE.email}`}
                    className="mt-1 inline-block text-sm text-[#52525B] dark:text-[#D4D4D8] hover:text-[#9A7B1C] dark:hover:text-[#D4AF37] transition-colors break-all"
                  >
                    {STUDIO_PROFILE.email}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <Clock
                  className="w-5 h-5 text-[#9A7B1C] dark:text-[#D4AF37] shrink-0 mt-0.5"
                  aria-hidden="true"
                />
                <div>
                  <p className="text-sm font-semibold text-[#18181B] dark:text-[#F8F7F4]">
                    Studio Hours
                  </p>
                  <p className="mt-1 text-sm text-[#52525B] dark:text-[#A1A1AA]">
                    {STUDIO_PROFILE.hoursDetail}
                  </p>
                </div>
              </div>
            </div>

            <div className="pt-2">
              <a
                href="https://www.google.com/maps/search/?api=1&query=Royal+Candid+1st+Floor+Plot+No+9+Path+No+7+Near+Janta+Clinic+Murlipura+Jaipur+302039"
                target="_blank"
                rel="noopener noreferrer nofollow"
                className="inline-flex items-center gap-2 text-sm font-semibold text-[#9A7B1C] dark:text-[#D4AF37] hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4AF37] rounded-sm"
              >
                <span>Open Google Business Profile &amp; Directions</span>
                <ExternalLink className="w-4 h-4" aria-hidden="true" />
              </a>
            </div>
          </div>

          {/* Right Interactive Booking Form Column */}
          <div className="lg:col-span-7 p-6 sm:p-8 lg:p-10 rounded-sm bg-[#FFFFFF] dark:bg-[#141418] border hairline-gold">
            <h3 className="font-editorial text-2xl font-medium text-[#18181B] dark:text-[#F8F7F4] mb-1">
              Request Custom Quote
            </h3>
            <p className="text-sm text-[#52525B] dark:text-[#A1A1AA] mb-6">
              Fill in your celebration or session details below to receive a curated
              package brochure and instant WhatsApp summary.
            </p>

            <BookingForm
              presetCategory={presetCategory}
              lastSubmittedAt={lastSubmittedAt}
              onSubmissionRecorded={onSubmissionRecorded}
            />
          </div>
        </div>
      </div>
    </section>
  );
};
