import React from 'react';
import { STUDIO_PROFILE } from '../data/studioData';
import { buildWhatsAppBookingUrl } from '../utils/security';
import { WhatsAppIcon } from './WhatsAppIcon';

/**
 * Compact, accessible Floating WhatsApp quick-chat widget pinned cleanly
 * in the bottom-right corner without obstructing content.
 */
export const FloatingWhatsApp: React.FC = () => {
  const whatsappUrl = buildWhatsAppBookingUrl(STUDIO_PROFILE.whatsappDigits);

  return (
    <a
      href={whatsappUrl}
      target="_blank"
      rel="noopener noreferrer nofollow"
      aria-label="Message Royal Candid on WhatsApp"
      className="fixed bottom-5 right-5 z-30 inline-flex items-center gap-2.5 px-3.5 py-2.5 sm:px-4 sm:py-2.5 rounded-full bg-[#141418] text-[#F8F7F4] border border-[#D4AF37]/50 shadow-lg hover:bg-[#1E1E24] hover:border-[#D4AF37] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4AF37]"
    >
      <WhatsAppIcon className="w-6 h-6 shrink-0" />
      <span className="hidden sm:inline text-xs font-semibold whitespace-nowrap">
        WhatsApp Studio
      </span>
    </a>
  );
};
