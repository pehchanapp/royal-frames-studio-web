import React from 'react';
import { MessageCircle } from 'lucide-react';
import { STUDIO_PROFILE } from '../data/studioData';
import { buildWhatsAppBookingUrl } from '../utils/security';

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
      className="fixed bottom-5 right-5 z-30 inline-flex items-center gap-2.5 px-4 py-3 rounded-full bg-[#141418] text-[#F8F7F4] border border-[#D4AF37]/50 shadow-lg hover:bg-[#D4AF37] hover:text-[#0B0B0D] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4AF37]"
    >
      <MessageCircle className="w-5 h-5 shrink-0" aria-hidden="true" />
      <span className="hidden sm:inline text-xs font-semibold whitespace-nowrap">
        WhatsApp Studio
      </span>
    </a>
  );
};
