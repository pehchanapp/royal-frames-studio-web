import test from 'node:test';
import assert from 'node:assert/strict';
import {
  encodeHtmlEntities,
  sanitizeTextInput,
  sanitizeSearchQuery,
  isValidPhoneNumber,
  isValidEmail,
  getRemainingCooldownMs,
  validateAndSanitizeBooking,
  isSafeExternalUrl,
  buildWhatsAppBookingUrl,
} from './security';

test('encodeHtmlEntities escapes all dangerous HTML characters', () => {
  const payload = `<script>alert("xss" & '1/2')</script>`;
  const encoded = encodeHtmlEntities(payload);
  assert.equal(
    encoded,
    '&lt;script&gt;alert(&quot;xss&quot; &amp; &#39;1&#x2F;2&#39;)&lt;&#x2F;script&gt;'
  );
});

test('sanitizeTextInput strips script tags, HTML markup, and javascript protocols', () => {
  const dirty = '<script>alert(1)</script><b>Aarav</b> javascript:void(0) Sharma';
  const clean = sanitizeTextInput(dirty);
  assert.equal(clean, 'Aarav void(0) Sharma');
  assert.equal(clean.includes('<'), false);
  assert.equal(clean.includes('script'), false);
});

test('sanitizeSearchQuery allows clean search strings and strips symbols', () => {
  assert.equal(sanitizeSearchQuery('Jaipur <img onerror=1> Pre-Wedding!'), 'Jaipur Pre-Wedding');
});

test('isValidPhoneNumber validates Indian & international numbers and rejects dummy numbers', () => {
  assert.equal(isValidPhoneNumber('+91 99288 88709'), true);
  assert.equal(isValidPhoneNumber('9829012345'), true);
  assert.equal(isValidPhoneNumber('12345'), false);
  assert.equal(isValidPhoneNumber('9999999999'), false);
  assert.equal(isValidPhoneNumber('abc1234567'), false);
});

test('isValidEmail validates optional and formatted email addresses', () => {
  assert.equal(isValidEmail(''), true);
  assert.equal(isValidEmail('client@example.com'), true);
  assert.equal(isValidEmail('not-an-email'), false);
});

test('getRemainingCooldownMs computes anti-spam rate limit accurately', () => {
  const start = 1_000_000;
  assert.equal(getRemainingCooldownMs(null, start), 0);
  assert.equal(getRemainingCooldownMs(start, start + 10_000, 30_000), 20_000);
  assert.equal(getRemainingCooldownMs(start, start + 35_000, 30_000), 0);
});

test('validateAndSanitizeBooking blocks honeypot bot submissions', () => {
  const result = validateAndSanitizeBooking({
    fullName: 'Bot User',
    phone: '+91 98290 12345',
    category: 'Weddings',
    preferredDate: '2026-12-20',
    eventLocation: 'Jaipur',
    notes: 'Spam',
    honeypot: 'https://spam.example',
  });
  assert.equal(result.valid, false);
  assert.equal(result.isBot, true);
});

test('validateAndSanitizeBooking rejects empty/invalid inputs and sanitizes valid inputs', () => {
  const invalid = validateAndSanitizeBooking({
    fullName: 'A',
    phone: '123',
    category: 'Unknown',
    preferredDate: '',
    eventLocation: '',
    notes: '',
  });
  assert.equal(invalid.valid, false);
  assert.ok(invalid.errors.fullName);
  assert.ok(invalid.errors.phone);
  assert.ok(invalid.errors.category);
  assert.ok(invalid.errors.preferredDate);
  assert.ok(invalid.errors.eventLocation);

  const valid = validateAndSanitizeBooking({
    fullName: '<script>alert(1)</script> Aarav Sharma',
    phone: '+91 98290 12345',
    category: 'Weddings',
    preferredDate: '2027-01-18',
    eventLocation: 'Rambagh Palace, Jaipur',
    notes: 'Two-day royal wedding & sangeet coverage',
    honeypot: '',
  });
  assert.equal(valid.valid, true);
  assert.equal(valid.sanitized?.fullName, 'Aarav Sharma');
  assert.equal(valid.sanitized?.encodedDisplay.eventLocation, 'Rambagh Palace, Jaipur');
});

test('buildWhatsAppBookingUrl and isSafeExternalUrl produce safe URLs', () => {
  const url = buildWhatsAppBookingUrl('+91 99288 88709', {
    fullName: 'Priya Mehta',
    phone: '+91 98290 54321',
    category: 'Pre-Wedding',
    preferredDate: '2027-02-14',
    eventLocation: 'Nahargarh Fort, Jaipur',
    notes: 'Golden hour shoot',
  });
  assert.ok(url.startsWith('https://wa.me/919928888709?text='));
  assert.equal(isSafeExternalUrl(url), true);
  assert.equal(isSafeExternalUrl('javascript:alert(1)'), false);
});
