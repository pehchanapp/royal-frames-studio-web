import React from 'react';
import { ExternalLink, Instagram, Facebook, MapPin, Mail, Phone } from 'lucide-react';
import { STUDIO_PROFILE } from '../data/studioData';
import { type LegalDocType } from './LegalModal';

interface FooterProps {
  onOpenLegal: (doc: Exclude<LegalDocType, null>) => void;
}

/**
 * Editorial Footer with exact studio address, contact links, working hours,
 * quick navigation, safe external social links, and legal modal triggers.
 */
export const Footer: React.FC<FooterProps> = ({ onOpenLegal }) => {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-[#FFFFFF] dark:bg-[#141418] border-t hairline-gold text-[#52525B] dark:text-[#A1A1AA]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-8">
          {/* Brand Column */}
          <div className="lg:col-span-4 space-y-4">
            <a
              href="#home"
              className="font-editorial text-2xl font-semibold text-[#18181B] dark:text-[#F8F7F4]"
            >
              {STUDIO_PROFILE.name}
            </a>
            <p className="text-sm leading-relaxed max-w-sm">
              {STUDIO_PROFILE.tagline}. Led by {STUDIO_PROFILE.founder}, preserving
              weddings, portraits, and luxury brands across Jaipur, Sikar, and
              destination venues nationwide.
            </p>
            <div className="flex items-center gap-3 pt-1">
              <a
                href={STUDIO_PROFILE.instagramUrl}
                target="_blank"
                rel="noopener noreferrer nofollow"
                aria-label="Royal Candid on Instagram"
                className="w-10 h-10 inline-flex items-center justify-center rounded-sm border hairline-gold text-[#18181B] dark:text-[#F8F7F4] hover:border-[#D4AF37] hover:text-[#9A7B1C] dark:hover:text-[#D4AF37] transition-colors"
              >
                <Instagram className="w-4 h-4" aria-hidden="true" />
              </a>
              <a
                href={STUDIO_PROFILE.facebookUrl}
                target="_blank"
                rel="noopener noreferrer nofollow"
                aria-label="Royal Candid on Facebook"
                className="w-10 h-10 inline-flex items-center justify-center rounded-sm border hairline-gold text-[#18181B] dark:text-[#F8F7F4] hover:border-[#D4AF37] hover:text-[#9A7B1C] dark:hover:text-[#D4AF37] transition-colors"
              >
                <Facebook className="w-4 h-4" aria-hidden="true" />
              </a>
              <a
                href={STUDIO_PROFILE.googleProfileUrl}
                target="_blank"
                rel="noopener noreferrer nofollow"
                aria-label="Royal Candid Google Business Profile"
                className="inline-flex items-center gap-1.5 px-3.5 h-10 text-xs font-medium rounded-sm border hairline-gold text-[#18181B] dark:text-[#F8F7F4] hover:border-[#D4AF37] hover:text-[#9A7B1C] dark:hover:text-[#D4AF37] transition-colors"
              >
                <span>Google Profile</span>
                <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
              </a>
            </div>
          </div>

          {/* Quick Navigation */}
          <div className="lg:col-span-2">
            <h3 className="font-editorial text-base font-semibold text-[#18181B] dark:text-[#F8F7F4] mb-4">
              Explore
            </h3>
            <ul className="space-y-2.5 text-sm">
              {[
                { label: 'Home', href: '#home' },
                { label: 'Portfolio', href: '#portfolio' },
                { label: 'Services & Packages', href: '#services' },
                { label: 'About the Studio', href: '#about' },
                { label: 'Client Reviews', href: '#reviews' },
                { label: 'Book a Shoot', href: '#contact' },
              ].map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    className="hover:text-[#9A7B1C] dark:hover:text-[#D4AF37] transition-colors"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Studio Address & Hours */}
          <div className="lg:col-span-3 space-y-3 text-sm">
            <h3 className="font-editorial text-base font-semibold text-[#18181B] dark:text-[#F8F7F4] mb-4">
              Visit Studio
            </h3>
            <p className="flex items-start gap-2.5 leading-relaxed">
              <MapPin
                className="w-4 h-4 text-[#9A7B1C] dark:text-[#D4AF37] shrink-0 mt-1"
                aria-hidden="true"
              />
              <span>{STUDIO_PROFILE.address}</span>
            </p>
            <p className="text-xs leading-relaxed pt-1">
              <strong className="font-semibold text-[#18181B] dark:text-[#F8F7F4]">
                Hours:
              </strong>{' '}
              {STUDIO_PROFILE.hoursShort}
            </p>
          </div>

          {/* Direct Contact */}
          <div className="lg:col-span-3 space-y-3 text-sm">
            <h3 className="font-editorial text-base font-semibold text-[#18181B] dark:text-[#F8F7F4] mb-4">
              Direct Desk
            </h3>
            <p className="flex items-center gap-2.5">
              <Phone
                className="w-4 h-4 text-[#9A7B1C] dark:text-[#D4AF37] shrink-0"
                aria-hidden="true"
              />
              <a
                href={STUDIO_PROFILE.phoneHref}
                className="tabular-nums hover:text-[#9A7B1C] dark:hover:text-[#D4AF37] transition-colors"
              >
                {STUDIO_PROFILE.phoneDisplay}
              </a>
            </p>
            <p className="flex items-center gap-2.5">
              <Mail
                className="w-4 h-4 text-[#9A7B1C] dark:text-[#D4AF37] shrink-0"
                aria-hidden="true"
              />
              <a
                href={`mailto:${STUDIO_PROFILE.email}`}
                className="hover:text-[#9A7B1C] dark:hover:text-[#D4AF37] transition-colors break-all"
              >
                {STUDIO_PROFILE.email}
              </a>
            </p>
          </div>
        </div>

        {/* Bottom Copyright & Legal Bar */}
        <div className="mt-12 pt-6 border-t hairline-gold flex flex-col sm:flex-row items-center justify-between gap-4 text-xs">
          <p>
            © {year} {STUDIO_PROFILE.name}, Jaipur. All photographic works protected.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-5">
            <button
              type="button"
              onClick={() => onOpenLegal('privacy')}
              className="hover:text-[#9A7B1C] dark:hover:text-[#D4AF37] transition-colors cursor-pointer"
            >
              Privacy Policy
            </button>
            <button
              type="button"
              onClick={() => onOpenLegal('terms')}
              className="hover:text-[#9A7B1C] dark:hover:text-[#D4AF37] transition-colors cursor-pointer"
            >
              Terms &amp; Conditions
            </button>
            <span aria-hidden="true" className="opacity-40">·</span>
            <span className="text-[#71717A] dark:text-[#A1A1AA]">
              Crafted by Pehchan
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
};
