import React, { useEffect, useId, useState } from 'react';
import {
  AlertCircle,
  CheckCircle2,
  Clock,
  RotateCcw,
  Send,
} from 'lucide-react';
import { STUDIO_PROFILE } from '../data/studioData';
import {
  ALLOWED_CATEGORIES,
  buildWhatsAppBookingUrl,
  getRemainingCooldownMs,
  SUBMISSION_COOLDOWN_MS,
  validateAndSanitizeBooking,
  type SanitizedBooking,
} from '../utils/security';
import { WhatsAppIcon } from './WhatsAppIcon';

interface BookingFormProps {
  presetCategory?: string;
  lastSubmittedAt: number | null;
  onSubmissionRecorded: (timestamp: number) => void;
  compact?: boolean;
}

/**
 * Security-hardened Booking & Quote Inquiry Form.
 * Implements strict input sanitization, HTML entity encoding, an off-screen honeypot
 * bot trap, client-side rate-limiting cooldowns, and direct WhatsApp handoff.
 */
export const BookingForm: React.FC<BookingFormProps> = ({
  presetCategory,
  lastSubmittedAt,
  onSubmissionRecorded,
  compact = false,
}) => {
  const idPrefix = useId();
  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [category, setCategory] = useState(
    presetCategory && (ALLOWED_CATEGORIES as readonly string[]).includes(presetCategory)
      ? presetCategory
      : ALLOWED_CATEGORIES[0]
  );
  const [preferredDate, setPreferredDate] = useState('');
  const [eventLocation, setEventLocation] = useState('');
  const [notes, setNotes] = useState('');
  /** Hidden honeypot trap — genuine users never see or edit this */
  const [honeypot, setHoneypot] = useState('');

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [confirmedBooking, setConfirmedBooking] =
    useState<SanitizedBooking | null>(null);
  const [cooldownSeconds, setCooldownSeconds] = useState(0);

  // Sync presetCategory whenever user clicks "Request Package Pricing" or "Book Similar Shoot"
  useEffect(() => {
    if (
      presetCategory &&
      (ALLOWED_CATEGORIES as readonly string[]).includes(presetCategory)
    ) {
      setCategory(presetCategory);
    }
  }, [presetCategory]);

  // Live cooldown ticker for anti-spam rate limiting
  useEffect(() => {
    const updateCooldown = () => {
      const remaining = getRemainingCooldownMs(
        lastSubmittedAt,
        Date.now(),
        SUBMISSION_COOLDOWN_MS
      );
      setCooldownSeconds(Math.ceil(remaining / 1000));
    };

    updateCooldown();
    if (!lastSubmittedAt) return;
    const interval = window.setInterval(updateCooldown, 500);
    return () => window.clearInterval(interval);
  }, [lastSubmittedAt]);

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const remainingMs = getRemainingCooldownMs(
      lastSubmittedAt,
      Date.now(),
      SUBMISSION_COOLDOWN_MS
    );
    if (remainingMs > 0) {
      setErrors({
        form: `Please wait ${Math.ceil(remainingMs / 1000)} seconds before sending another inquiry.`,
      });
      return;
    }

    const result = validateAndSanitizeBooking({
      fullName,
      phone,
      category,
      preferredDate,
      eventLocation,
      notes,
      honeypot,
    });

    if (!result.valid || !result.sanitized) {
      setErrors(result.errors as Record<string, string>);
      return;
    }

    setErrors({});
    setConfirmedBooking(result.sanitized);
    onSubmissionRecorded(Date.now());
  };

  const handleReset = () => {
    setConfirmedBooking(null);
    setFullName('');
    setPhone('');
    setPreferredDate('');
    setEventLocation('');
    setNotes('');
    setHoneypot('');
    setErrors({});
  };

  if (confirmedBooking) {
    const whatsappDirectUrl = buildWhatsAppBookingUrl(
      STUDIO_PROFILE.whatsappDigits,
      confirmedBooking
    );

    return (
      <div
        role="status"
        aria-live="polite"
        data-testid="booking-confirmation"
        className="rounded-sm border hairline-gold bg-[#F7F4EE] dark:bg-[#0B0B0D] p-6 sm:p-8"
      >
        <div className="flex items-start gap-3.5">
          <CheckCircle2
            className="w-6 h-6 text-[#15803D] dark:text-[#4ADE80] shrink-0 mt-0.5"
            aria-hidden="true"
          />
          <div>
            <h3 className="font-editorial text-2xl font-medium text-[#18181B] dark:text-[#F8F7F4]">
              Inquiry Received — Thank You, {confirmedBooking.fullName}
            </h3>
            <p className="mt-1.5 text-sm text-[#52525B] dark:text-[#A1A1AA] leading-relaxed">
              Your quote request has been sanitized and prepared for{' '}
              {STUDIO_PROFILE.founder} and the {STUDIO_PROFILE.name} desk. Send it
              directly on WhatsApp for the fastest availability check.
            </p>
          </div>
        </div>

        {/* Sanitized Summary rendered strictly via React text bindings (zero raw HTML) */}
        <dl className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-4 py-5 border-y hairline-gold text-sm">
          <div>
            <dt className="text-xs text-[#71717A] dark:text-[#A1A1AA]">Client Name</dt>
            <dd className="mt-0.5 font-medium text-[#18181B] dark:text-[#F8F7F4]">
              {confirmedBooking.fullName}
            </dd>
          </div>
          <div>
            <dt className="text-xs text-[#71717A] dark:text-[#A1A1AA]">Phone / WhatsApp</dt>
            <dd className="mt-0.5 font-medium tabular-nums text-[#18181B] dark:text-[#F8F7F4]">
              {confirmedBooking.phone}
            </dd>
          </div>
          <div>
            <dt className="text-xs text-[#71717A] dark:text-[#A1A1AA]">Shoot Category</dt>
            <dd className="mt-0.5 font-medium text-[#18181B] dark:text-[#F8F7F4]">
              {confirmedBooking.category}
            </dd>
          </div>
          <div>
            <dt className="text-xs text-[#71717A] dark:text-[#A1A1AA]">Preferred Date</dt>
            <dd className="mt-0.5 font-medium tabular-nums text-[#18181B] dark:text-[#F8F7F4]">
              {confirmedBooking.preferredDate}
            </dd>
          </div>
          <div className="sm:col-span-2">
            <dt className="text-xs text-[#71717A] dark:text-[#A1A1AA]">Event Location</dt>
            <dd className="mt-0.5 font-medium text-[#18181B] dark:text-[#F8F7F4]">
              {confirmedBooking.eventLocation}
            </dd>
          </div>
          {confirmedBooking.notes && (
            <div className="sm:col-span-2">
              <dt className="text-xs text-[#71717A] dark:text-[#A1A1AA]">Notes</dt>
              <dd className="mt-0.5 text-[#27272A] dark:text-[#E4E4E7]">
                {confirmedBooking.notes}
              </dd>
            </div>
          )}
        </dl>

        <div className="mt-6 flex flex-wrap items-center gap-3">
          <a
            href={whatsappDirectUrl}
            target="_blank"
            rel="noopener noreferrer nofollow"
            className="inline-flex items-center gap-2 px-5 py-3 text-sm font-semibold rounded-sm bg-[#D4AF37] text-[#0B0B0D] hover:bg-[#E1BE4C] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4AF37]"
          >
            <WhatsAppIcon className="w-5 h-5 shrink-0" />
            <span>Send Inquiry via WhatsApp</span>
          </a>

          <button
            type="button"
            onClick={handleReset}
            disabled={cooldownSeconds > 0}
            className="inline-flex items-center gap-2 px-4 py-3 text-sm font-medium rounded-sm border hairline-gold text-[#18181B] dark:text-[#F8F7F4] hover:border-[#D4AF37] disabled:opacity-55 disabled:cursor-not-allowed transition-colors cursor-pointer"
          >
            <RotateCcw className="w-4 h-4" aria-hidden="true" />
            <span>
              {cooldownSeconds > 0
                ? `New Inquiry in ${cooldownSeconds}s`
                : 'Submit Another Inquiry'}
            </span>
          </button>
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-4">
      {/* Off-screen Honeypot Trap for automated spam bots */}
      <div
        aria-hidden="true"
        className="absolute -left-[9999px] w-px h-px overflow-hidden opacity-0 pointer-events-none"
      >
        <label htmlFor={`${idPrefix}-website`}>Leave this field empty</label>
        <input
          id={`${idPrefix}-website`}
          name="website_url_confirm"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          value={honeypot}
          onChange={(e) => setHoneypot(e.target.value)}
        />
      </div>

      {errors.form && (
        <div
          role="alert"
          className="flex items-start gap-2.5 p-3.5 rounded-sm border border-[#B91C1C]/40 bg-[#B91C1C]/10 text-[#991B1B] dark:text-[#FCA5A5] text-sm"
        >
          <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" aria-hidden="true" />
          <span>{errors.form}</span>
        </div>
      )}

      <div className={`grid grid-cols-1 ${compact ? 'sm:grid-cols-2' : 'sm:grid-cols-2'} gap-4`}>
        {/* Full Name */}
        <div>
          <label
            htmlFor={`${idPrefix}-name`}
            className="block text-xs font-medium text-[#3F3F46] dark:text-[#D4D4D8] mb-1.5"
          >
            Full Name *
          </label>
          <input
            id={`${idPrefix}-name`}
            name="fullName"
            type="text"
            required
            maxLength={80}
            autoComplete="name"
            value={fullName}
            onChange={(e) => setFullName(e.target.value)}
            placeholder="e.g. Aarav & Meera Sharma"
            aria-invalid={Boolean(errors.fullName)}
            className="w-full px-3.5 py-2.5 text-sm rounded-sm bg-[#FFFFFF] dark:bg-[#0B0B0D] text-[#18181B] dark:text-[#F8F7F4] placeholder:text-[#71717A] dark:placeholder:text-[#71717A] border hairline-gold focus:outline-none focus:ring-2 focus:ring-[#D4AF37]"
          />
          {errors.fullName && (
            <p className="mt-1 text-xs text-[#B91C1C] dark:text-[#FCA5A5]">
              {errors.fullName}
            </p>
          )}
        </div>

        {/* Phone / WhatsApp */}
        <div>
          <label
            htmlFor={`${idPrefix}-phone`}
            className="block text-xs font-medium text-[#3F3F46] dark:text-[#D4D4D8] mb-1.5"
          >
            Phone / WhatsApp Number *
          </label>
          <input
            id={`${idPrefix}-phone`}
            name="phone"
            type="tel"
            required
            maxLength={20}
            autoComplete="tel"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            placeholder="+91 98290 00000"
            aria-invalid={Boolean(errors.phone)}
            className="w-full px-3.5 py-2.5 text-sm rounded-sm bg-[#FFFFFF] dark:bg-[#0B0B0D] text-[#18181B] dark:text-[#F8F7F4] placeholder:text-[#71717A] border hairline-gold focus:outline-none focus:ring-2 focus:ring-[#D4AF37]"
          />
          {errors.phone && (
            <p className="mt-1 text-xs text-[#B91C1C] dark:text-[#FCA5A5]">
              {errors.phone}
            </p>
          )}
        </div>

        {/* Shoot Category */}
        <div>
          <label
            htmlFor={`${idPrefix}-category`}
            className="block text-xs font-medium text-[#3F3F46] dark:text-[#D4D4D8] mb-1.5"
          >
            Shoot Category *
          </label>
          <select
            id={`${idPrefix}-category`}
            name="category"
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            aria-invalid={Boolean(errors.category)}
            className="w-full px-3.5 py-2.5 text-sm rounded-sm bg-[#FFFFFF] dark:bg-[#0B0B0D] text-[#18181B] dark:text-[#F8F7F4] border hairline-gold focus:outline-none focus:ring-2 focus:ring-[#D4AF37]"
          >
            {ALLOWED_CATEGORIES.map((cat) => (
              <option key={cat} value={cat}>
                {cat}
              </option>
            ))}
          </select>
          {errors.category && (
            <p className="mt-1 text-xs text-[#B91C1C] dark:text-[#FCA5A5]">
              {errors.category}
            </p>
          )}
        </div>

        {/* Preferred Date */}
        <div>
          <label
            htmlFor={`${idPrefix}-date`}
            className="block text-xs font-medium text-[#3F3F46] dark:text-[#D4D4D8] mb-1.5"
          >
            Preferred Date *
          </label>
          <input
            id={`${idPrefix}-date`}
            name="preferredDate"
            type="date"
            required
            value={preferredDate}
            onChange={(e) => setPreferredDate(e.target.value)}
            aria-invalid={Boolean(errors.preferredDate)}
            className="w-full px-3.5 py-2.5 text-sm rounded-sm bg-[#FFFFFF] dark:bg-[#0B0B0D] text-[#18181B] dark:text-[#F8F7F4] border hairline-gold focus:outline-none focus:ring-2 focus:ring-[#D4AF37]"
          />
          {errors.preferredDate && (
            <p className="mt-1 text-xs text-[#B91C1C] dark:text-[#FCA5A5]">
              {errors.preferredDate}
            </p>
          )}
        </div>
      </div>

      {/* Event Location */}
      <div>
        <label
          htmlFor={`${idPrefix}-location`}
          className="block text-xs font-medium text-[#3F3F46] dark:text-[#D4D4D8] mb-1.5"
        >
          Event City or Venue Location *
        </label>
        <input
          id={`${idPrefix}-location`}
          name="eventLocation"
          type="text"
          required
          maxLength={100}
          value={eventLocation}
          onChange={(e) => setEventLocation(e.target.value)}
          placeholder="e.g. Jaipur Palace Venue, Murlipura Studio, or Sikar"
          aria-invalid={Boolean(errors.eventLocation)}
          className="w-full px-3.5 py-2.5 text-sm rounded-sm bg-[#FFFFFF] dark:bg-[#0B0B0D] text-[#18181B] dark:text-[#F8F7F4] placeholder:text-[#71717A] border hairline-gold focus:outline-none focus:ring-2 focus:ring-[#D4AF37]"
        />
        {errors.eventLocation && (
          <p className="mt-1 text-xs text-[#B91C1C] dark:text-[#FCA5A5]">
            {errors.eventLocation}
          </p>
        )}
      </div>

      {/* Custom Notes */}
      <div>
        <label
          htmlFor={`${idPrefix}-notes`}
          className="block text-xs font-medium text-[#3F3F46] dark:text-[#D4D4D8] mb-1.5"
        >
          Custom Notes &amp; Event Details (Optional)
        </label>
        <textarea
          id={`${idPrefix}-notes`}
          name="notes"
          rows={compact ? 3 : 4}
          maxLength={400}
          value={notes}
          onChange={(e) => setNotes(e.target.value)}
          placeholder="Share number of events, guest count, or film & album preferences..."
          className="w-full px-3.5 py-2.5 text-sm rounded-sm bg-[#FFFFFF] dark:bg-[#0B0B0D] text-[#18181B] dark:text-[#F8F7F4] placeholder:text-[#71717A] border hairline-gold focus:outline-none focus:ring-2 focus:ring-[#D4AF37] resize-y"
        />
      </div>

      {/* Submit Action + Cooldown Notice */}
      <div className="pt-1 flex flex-wrap items-center justify-between gap-4">
        <button
          type="submit"
          disabled={cooldownSeconds > 0}
          className="inline-flex items-center justify-center gap-2 px-6 py-3.5 text-sm font-semibold rounded-sm bg-[#D4AF37] text-[#0B0B0D] hover:bg-[#E1BE4C] disabled:opacity-55 disabled:cursor-not-allowed transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#D4AF37]"
        >
          {cooldownSeconds > 0 ? (
            <>
              <Clock className="w-4 h-4" aria-hidden="true" />
              <span className="tabular-nums">Wait {cooldownSeconds}s</span>
            </>
          ) : (
            <>
              <Send className="w-4 h-4" aria-hidden="true" />
              <span>Request Availability &amp; Quote</span>
            </>
          )}
        </button>

        <p className="text-xs text-[#71717A] dark:text-[#A1A1AA]">
          Direct studio response via call or WhatsApp within 2 hours.
        </p>
      </div>
    </form>
  );
};
