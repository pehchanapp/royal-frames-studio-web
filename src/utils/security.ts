/**
 * Client-side security, input sanitization, XSS prevention, honeypot detection,
 * and anti-spam rate limiting utilities for Royal Candid Photography Studio.
 */

export interface BookingInput {
  fullName: string;
  phone: string;
  email?: string;
  category: string;
  preferredDate: string;
  eventLocation: string;
  notes: string;
  /** Off-screen honeypot field that must remain empty for genuine submissions */
  honeypot?: string;
}

export interface SanitizedBooking {
  fullName: string;
  phone: string;
  email: string;
  category: string;
  preferredDate: string;
  eventLocation: string;
  notes: string;
  /** Pre-escaped display values strictly encoded against HTML/script injection */
  encodedDisplay: {
    fullName: string;
    phone: string;
    category: string;
    preferredDate: string;
    eventLocation: string;
    notes: string;
  };
}

export interface BookingValidationResult {
  valid: boolean;
  isBot?: boolean;
  errors: Partial<Record<keyof BookingInput | 'form', string>>;
  sanitized?: SanitizedBooking;
}

export const ALLOWED_CATEGORIES = [
  'Weddings',
  'Pre-Wedding',
  'Newborn & Kids',
  'Portraits & Fashion',
  'Commercial & Product',
  'Drone & Event Film',
] as const;

export const SUBMISSION_COOLDOWN_MS = 30_000;

/**
 * Encodes potentially unsafe HTML characters to their entity equivalents
 * (`<`, `>`, `&`, `"`, `'`, `/`) so user text can never be interpreted as markup.
 */
export function encodeHtmlEntities(raw: string): string {
  return raw
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;')
    .replace(/\//g, '&#x2F;');
}

/**
 * Removes control characters, inline script tags/protocols, and applies strict
 * character whitelisting while capping string length.
 */
export function sanitizeTextInput(
  raw: string,
  options: { maxLength?: number; pattern?: RegExp } = {}
): string {
  const { maxLength = 240, pattern = /[^a-zA-Z0-9\s.,'&()\-:+/@]/g } = options;
  if (typeof raw !== 'string') return '';

  // Strip script blocks and dangerous URI schemes before whitelisting
  const stripped = raw
    .replace(/<script[\s\S]*?>[\s\S]*?<\/script>/gi, '')
    .replace(/<[^>]*>/g, '')
    .replace(/javascript:/gi, '')
    .replace(/data:/gi, '')
    .replace(/vbscript:/gi, '')
    .replace(/[\u0000-\u001F\u007F]/g, ' ');

  return stripped
    .replace(pattern, '')
    .replace(/\s+/g, ' ')
    .trim()
    .slice(0, maxLength);
}

/**
 * Sanitizes interactive search/filter input with strict alphanumeric & space whitelisting.
 */
export function sanitizeSearchQuery(raw: string): string {
  return sanitizeTextInput(raw, {
    maxLength: 60,
    pattern: /[^a-zA-Z0-9\s\-&]/g,
  });
}

/**
 * Validates Indian and international phone/WhatsApp numbers (10 to 15 digits).
 */
export function isValidPhoneNumber(raw: string): boolean {
  const cleaned = raw.replace(/[\s\-().]/g, '');
  if (!/^\+?[0-9]{10,15}$/.test(cleaned)) {
    return false;
  }
  const digitsOnly = cleaned.replace(/\D/g, '');
  // Reject obvious dummy sequences like 0000000000 or 1111111111
  if (/^(\d)\1{9,}$/.test(digitsOnly)) {
    return false;
  }
  return digitsOnly.length >= 10 && digitsOnly.length <= 15;
}

/**
 * Validates standard email format when provided.
 */
export function isValidEmail(raw: string): boolean {
  if (!raw.trim()) return true;
  return /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/.test(raw.trim());
}

/**
 * Validates an ISO date string (YYYY-MM-DD) and ensures it is not wildly invalid.
 */
export function isValidPreferredDate(dateStr: string): boolean {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(dateStr)) return false;
  const parsed = new Date(`${dateStr}T00:00:00`);
  return !Number.isNaN(parsed.getTime());
}

/**
 * Checks whether a submission is currently within the client-side rate-limit cooldown window.
 */
export function getRemainingCooldownMs(
  lastSubmissionTimestamp: number | null,
  now: number = Date.now(),
  cooldownMs: number = SUBMISSION_COOLDOWN_MS
): number {
  if (!lastSubmissionTimestamp || lastSubmissionTimestamp <= 0) return 0;
  const elapsed = now - lastSubmissionTimestamp;
  if (elapsed < 0) return 0;
  return Math.max(0, cooldownMs - elapsed);
}

/**
 * Validates and sanitizes the entire Booking / Quote inquiry payload.
 * Includes honeypot bot trapping, strict input whitelisting, and HTML entity encoding.
 */
export function validateAndSanitizeBooking(
  input: BookingInput
): BookingValidationResult {
  // 1. Silent bot trap via off-screen honeypot field
  if (input.honeypot && input.honeypot.trim().length > 0) {
    return {
      valid: false,
      isBot: true,
      errors: { form: 'Automated submission blocked.' },
    };
  }

  const errors: Partial<Record<keyof BookingInput | 'form', string>> = {};

  const fullName = sanitizeTextInput(input.fullName, {
    maxLength: 80,
    pattern: /[^a-zA-Z\s.'\-]/g,
  });
  const phone = sanitizeTextInput(input.phone, {
    maxLength: 20,
    pattern: /[^0-9+\s\-()]/g,
  });
  const email = sanitizeTextInput(input.email ?? '', {
    maxLength: 100,
    pattern: /[^a-zA-Z0-9._%+\-@]/g,
  });
  const eventLocation = sanitizeTextInput(input.eventLocation, {
    maxLength: 100,
    pattern: /[^a-zA-Z0-9\s,.'\-/]/g,
  });
  const notes = sanitizeTextInput(input.notes, {
    maxLength: 400,
    pattern: /[^a-zA-Z0-9\s.,'&()\-:+!?/]/g,
  });
  const category = (ALLOWED_CATEGORIES as readonly string[]).includes(input.category)
    ? input.category
    : '';
  const preferredDate = input.preferredDate.trim();

  if (fullName.length < 2) {
    errors.fullName = 'Please enter your full name (at least 2 letters).';
  }

  if (!isValidPhoneNumber(phone)) {
    errors.phone = 'Please enter a valid 10–15 digit phone or WhatsApp number.';
  }

  if (email && !isValidEmail(email)) {
    errors.email = 'Please enter a valid email address.';
  }

  if (!category) {
    errors.category = 'Please choose a shoot category.';
  }

  if (!isValidPreferredDate(preferredDate)) {
    errors.preferredDate = 'Please select a preferred shoot or event date.';
  }

  if (eventLocation.length < 2) {
    errors.eventLocation = 'Please enter the city or venue location.';
  }

  if (Object.keys(errors).length > 0) {
    return { valid: false, errors };
  }

  return {
    valid: true,
    errors: {},
    sanitized: {
      fullName,
      phone,
      email,
      category,
      preferredDate,
      eventLocation,
      notes,
      encodedDisplay: {
        fullName: encodeHtmlEntities(fullName),
        phone: encodeHtmlEntities(phone),
        category: encodeHtmlEntities(category),
        preferredDate: encodeHtmlEntities(preferredDate),
        eventLocation: encodeHtmlEntities(eventLocation),
        notes: encodeHtmlEntities(notes),
      },
    },
  };
}

/**
 * Ensures external URLs only use safe https:, tel:, or mailto: protocols.
 */
export function isSafeExternalUrl(url: string): boolean {
  const trimmed = url.trim();
  return (
    trimmed.startsWith('https://') ||
    trimmed.startsWith('tel:') ||
    trimmed.startsWith('mailto:')
  );
}

/**
 * Builds a properly encoded WhatsApp click-to-chat URL (`https://wa.me/...`)
 * wired to the studio's phone number with sanitized inquiry details.
 */
export function buildWhatsAppBookingUrl(
  studioPhoneDigits: string,
  booking?: Pick<
    SanitizedBooking,
    'fullName' | 'phone' | 'category' | 'preferredDate' | 'eventLocation' | 'notes'
  >
): string {
  const cleanDigits = studioPhoneDigits.replace(/\D/g, '');
  if (!booking) {
    const greeting =
      'Hello Royal Candid! I would like to inquire about photography packages and availability.';
    return `https://wa.me/${cleanDigits}?text=${encodeURIComponent(greeting)}`;
  }

  const lines = [
    'Hello Royal Candid! I would like to request a quote:',
    `Name: ${booking.fullName}`,
    `Phone: ${booking.phone}`,
    `Shoot Category: ${booking.category}`,
    `Preferred Date: ${booking.preferredDate}`,
    `Location: ${booking.eventLocation}`,
    booking.notes ? `Notes: ${booking.notes}` : null,
  ].filter(Boolean);

  return `https://wa.me/${cleanDigits}?text=${encodeURIComponent(lines.join('\n'))}`;
}
