import React from 'react';
import {
  ArrowRight,
  Baby,
  Check,
  Compass,
  Film,
  Heart,
  Package,
  Sparkles,
} from 'lucide-react';
import { SERVICE_PACKAGES, type ServicePackage } from '../data/studioData';

interface ServicesShowcaseProps {
  onRequestPricing: (bookingCategory: string) => void;
}

const SERVICE_ICONS: Record<ServicePackage['iconName'], React.FC<{ className?: string }>> = {
  heart: Heart,
  film: Film,
  baby: Baby,
  sparkles: Sparkles,
  package: Package,
  compass: Compass,
};

/**
 * 6-Card Editorial Services & Packages Showcase tailored to Royal Candid's
 * authentic Google Business Profile services.
 */
export const ServicesShowcase: React.FC<ServicesShowcaseProps> = ({
  onRequestPricing,
}) => {
  return (
    <section
      id="services"
      aria-labelledby="services-heading"
      className="py-20 sm:py-24 lg:py-28 bg-[#FFFFFF] dark:bg-[#141418] border-y hairline-gold"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl">
          <p className="text-xs sm:text-sm font-medium tracking-[0.14em] text-[#9A7B1C] dark:text-[#D4AF37] mb-3">
            Services &amp; Bespoke Packages
          </p>
          <h2
            id="services-heading"
            className="font-editorial text-3xl sm:text-4xl lg:text-5xl font-medium tracking-tight text-[#18181B] dark:text-[#F8F7F4] text-balance"
          >
            Crafted Coverage for Milestones &amp; Brands
          </h2>
          <p className="mt-4 text-base text-[#52525B] dark:text-[#A1A1AA] leading-relaxed max-w-2xl">
            Every assignment includes pre-shoot consultation, lighting choreography,
            and hand-graded archival delivery tailored to your celebration or brand.
          </p>
        </div>

        <div className="mt-14 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {SERVICE_PACKAGES.map((pkg) => {
            const Icon = SERVICE_ICONS[pkg.iconName];
            return (
              <article
                key={pkg.id}
                className="flex flex-col justify-between p-7 sm:p-8 rounded-sm bg-[#F7F4EE] dark:bg-[#0B0B0D] border hairline-gold transition-colors hover:border-[#9A7B1C]/60 dark:hover:border-[#D4AF37]/60"
              >
                <div>
                  <div className="flex items-center justify-between gap-4">
                    <span className="w-11 h-11 rounded-sm border hairline-gold bg-[#FFFFFF] dark:bg-[#141418] text-[#9A7B1C] dark:text-[#D4AF37] inline-flex items-center justify-center">
                      <Icon className="w-5 h-5" aria-hidden="true" />
                    </span>
                    <span className="text-xs font-medium tabular-nums text-[#71717A] dark:text-[#A1A1AA]">
                      {pkg.index}
                    </span>
                  </div>

                  <h3 className="mt-6 font-editorial text-2xl font-medium text-[#18181B] dark:text-[#F8F7F4]">
                    {pkg.title}
                  </h3>

                  <p className="mt-3 text-sm text-[#52525B] dark:text-[#A1A1AA] leading-relaxed">
                    {pkg.summary}
                  </p>

                  <ul className="mt-6 space-y-2.5 border-t hairline-gold pt-5">
                    {pkg.deliverables.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-2.5 text-sm text-[#27272A] dark:text-[#E4E4E7]"
                      >
                        <Check
                          className="w-4 h-4 text-[#9A7B1C] dark:text-[#D4AF37] shrink-0 mt-0.5"
                          aria-hidden="true"
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-8 pt-5 border-t hairline-gold">
                  <p className="text-xs font-medium text-[#71717A] dark:text-[#A1A1AA] mb-4">
                    {pkg.startingFrom}
                  </p>
                  <button
                    type="button"
                    onClick={() => onRequestPricing(pkg.bookingCategory)}
                    aria-label={`Request Package Pricing for ${pkg.title}`}
                    className="w-full inline-flex items-center justify-between px-4 py-3 text-sm font-semibold rounded-sm border hairline-gold bg-[#FFFFFF] dark:bg-[#141418] text-[#18181B] dark:text-[#F8F7F4] hover:bg-[#D4AF37] hover:text-[#0B0B0D] hover:border-[#D4AF37] transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4AF37]"
                  >
                    <span>Request Package Pricing</span>
                    <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
};
