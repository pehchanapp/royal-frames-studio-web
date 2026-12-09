import React, { useEffect, useState } from 'react';
import { Menu, Moon, Sun, X } from 'lucide-react';
import { STUDIO_PROFILE } from '../data/studioData';
import { buildWhatsAppBookingUrl } from '../utils/security';
import { WhatsAppIcon } from './WhatsAppIcon';

interface NavbarProps {
  isDark: boolean;
  onToggleTheme: () => void;
  onOpenBooking: (presetCategory?: string) => void;
}

const NAV_LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'Portfolio', href: '#portfolio' },
  { label: 'Services', href: '#services' },
  { label: 'About', href: '#about' },
  { label: 'Reviews', href: '#reviews' },
  { label: 'Contact', href: '#contact' },
];

/**
 * Sticky glassmorphic top navigation bar adhering to a clean 3-zone layout:
 * Brand wordmark — Concise single-line nav links — Action controls.
 */
export const Navbar: React.FC<NavbarProps> = ({
  isDark,
  onToggleTheme,
  onOpenBooking,
}) => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const whatsappUrl = buildWhatsAppBookingUrl(STUDIO_PROFILE.whatsappDigits);

  return (
    <header
      className={`fixed top-0 inset-x-0 z-40 transition-colors duration-200 ${
        scrolled
          ? 'bg-[#F7F4EE]/88 dark:bg-[#0B0B0D]/85 backdrop-blur-md border-b hairline-gold'
          : 'bg-gradient-to-b from-black/70 via-black/35 to-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 md:h-[72px] flex items-center justify-between gap-6 lg:gap-8">
        {/* Zone 1: Single-line brand wordmark */}
        <a
          href="#home"
          className={`font-editorial text-xl sm:text-2xl font-semibold tracking-tight whitespace-nowrap shrink-0 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4AF37] rounded-sm ${
            scrolled
              ? 'text-[#18181B] dark:text-[#F8F7F4]'
              : 'text-[#F8F7F4]'
          }`}
        >
          {STUDIO_PROFILE.name}
        </a>

        {/* Zone 2: Primary navigation links */}
        <nav
          aria-label="Primary Navigation"
          className="hidden lg:flex items-center gap-7"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className={`text-sm font-medium whitespace-nowrap shrink-0 relative py-1 transition-colors after:content-[''] after:absolute after:left-0 after:bottom-0 after:h-[1px] after:w-0 after:bg-[#D4AF37] hover:after:w-full after:transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4AF37] rounded-sm ${
                scrolled
                  ? 'text-[#3F3F46] hover:text-[#18181B] dark:text-[#D4D4D8] dark:hover:text-[#F8F7F4]'
                  : 'text-[#F8F7F4]/90 hover:text-[#F8F7F4]'
              }`}
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: Primary CTA + subtle WhatsApp quick-chat & Daylight toggle */}
        <div className="flex items-center gap-2 sm:gap-3 shrink-0">
          <button
            type="button"
            onClick={onToggleTheme}
            aria-label={isDark ? 'Switch to Daylight Gallery Mode' : 'Switch to Dark Obsidian Mode'}
            title={isDark ? 'Daylight Mode' : 'Obsidian Mode'}
            className={`w-10 h-10 inline-flex items-center justify-center rounded-full border transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4AF37] ${
              scrolled
                ? 'border-[#18181B]/15 text-[#18181B] hover:border-[#9A7B1C] dark:border-[#D4AF37]/25 dark:text-[#F8F7F4] dark:hover:border-[#D4AF37]'
                : 'border-white/25 text-[#F8F7F4] hover:border-[#D4AF37]'
            }`}
          >
            {isDark ? <Sun className="w-4 h-4" aria-hidden="true" /> : <Moon className="w-4 h-4" aria-hidden="true" />}
          </button>

          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer nofollow"
            aria-label="Chat with Royal Candid on WhatsApp"
            title="WhatsApp Quick Chat"
            className={`w-10 h-10 inline-flex items-center justify-center rounded-full border transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4AF37] ${
              scrolled
                ? 'border-[#18181B]/15 text-[#18181B] hover:border-[#9A7B1C] hover:text-[#9A7B1C] dark:border-[#D4AF37]/25 dark:text-[#F8F7F4] dark:hover:border-[#D4AF37] dark:hover:text-[#D4AF37]'
                : 'border-white/25 text-[#F8F7F4] hover:border-[#D4AF37] hover:text-[#D4AF37]'
            }`}
          >
            <WhatsAppIcon className="w-5 h-5" />
          </a>

          <button
            type="button"
            onClick={() => onOpenBooking()}
            className="hidden sm:inline-flex items-center justify-center px-5 py-2.5 text-sm font-semibold rounded-sm bg-[#D4AF37] text-[#0B0B0D] hover:bg-[#E1BE4C] transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#D4AF37]"
          >
            Book a Shoot
          </button>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileMenuOpen}
            className={`lg:hidden w-11 h-11 inline-flex items-center justify-center rounded-sm border transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4AF37] ${
              scrolled
                ? 'border-[#18181B]/15 text-[#18181B] dark:border-[#D4AF37]/25 dark:text-[#F8F7F4]'
                : 'border-white/25 text-[#F8F7F4]'
            }`}
          >
            {mobileMenuOpen ? <X className="w-5 h-5" aria-hidden="true" /> : <Menu className="w-5 h-5" aria-hidden="true" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <nav
          aria-label="Mobile Navigation"
          className="lg:hidden bg-[#F7F4EE] dark:bg-[#0B0B0D] border-b hairline-gold px-5 pt-3 pb-6 space-y-1 shadow-xl"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setMobileMenuOpen(false)}
              className="block py-3 text-base font-medium text-[#18181B] dark:text-[#F8F7F4] border-b border-black/5 dark:border-white/5 hover:text-[#9A7B1C] dark:hover:text-[#D4AF37]"
            >
              {link.label}
            </a>
          ))}
          <div className="pt-4">
            <button
              type="button"
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenBooking();
              }}
              className="w-full py-3 px-5 text-sm font-semibold rounded-sm bg-[#D4AF37] text-[#0B0B0D] hover:bg-[#E1BE4C] transition-colors cursor-pointer"
            >
              Book a Shoot
            </button>
          </div>
        </nav>
      )}
    </header>
  );
};
