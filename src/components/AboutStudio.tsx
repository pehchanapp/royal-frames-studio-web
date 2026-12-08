import React from 'react';
import { STUDIO_IMAGES, STUDIO_PROFILE } from '../data/studioData';
import { ProtectedImage } from './ProtectedImage';

interface AboutStudioProps {
  onOpenBooking: (presetCategory?: string) => void;
}

const STUDIO_PILLARS = [
  {
    number: '01',
    title: 'Unscripted Documentary Storytelling',
    description:
      'We observe quietly so families stay immersed in the celebration—capturing fleeting laughter, teary blessings, and quiet glances without intrusive staging.',
  },
  {
    number: '02',
    title: 'Natural Light & Cinema Studio Mastery',
    description:
      'Whether photographing golden-hour pheras at a Jaipur fort or sculpting commercial jewelry reflections with cinema softboxes, every frame is balanced for true skin tones.',
  },
  {
    number: '03',
    title: 'Location, Timeline & Wardrobe Guidance',
    description:
      'Before every session, Chandrabhan and our team help plan light-friendly timelines, Rajasthan heritage permits, and cohesive color palettes for effortless elegance.',
  },
];

/**
 * Split Editorial About the Studio & Behind-the-Scenes section.
 */
export const AboutStudio: React.FC<AboutStudioProps> = ({ onOpenBooking }) => {
  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="py-20 sm:py-24 lg:py-28 bg-[#F7F4EE] dark:bg-[#0B0B0D]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-stretch">
          {/* Left Visual Column — Behind-the-Scenes Studio Photograph */}
          <div className="lg:col-span-6 flex flex-col">
            <div className="relative flex-1 min-h-[340px] sm:min-h-[440px] overflow-hidden rounded-sm border hairline-gold bg-[#141418]">
              <ProtectedImage
                src={STUDIO_IMAGES.studioBts}
                alt="Behind the scenes inside Royal Candid studio in Jaipur showing sculpted softbox lighting and cinema camera equipment"
                fallbackTitle="Royal Candid Studio — Behind the Lens"
                className="w-full h-full lg:h-full object-cover"
              />
              <div
                aria-hidden="true"
                className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-black/80 via-black/35 to-transparent"
              />
              <div className="absolute bottom-5 left-5 right-5 flex flex-wrap items-center justify-between gap-2 text-xs text-[#E4E4E7]">
                <span>Lead Photographer · {STUDIO_PROFILE.founder}</span>
                <span>{STUDIO_PROFILE.shortLocation}</span>
              </div>
            </div>
          </div>

          {/* Right Editorial Narrative Column */}
          <div className="lg:col-span-6 flex flex-col justify-center">
            <p className="text-xs sm:text-sm font-medium tracking-[0.14em] text-[#9A7B1C] dark:text-[#D4AF37] mb-3">
              About {STUDIO_PROFILE.name}
            </p>
            <h2
              id="about-heading"
              className="font-editorial text-3xl sm:text-4xl lg:text-[2.75rem] font-medium leading-[1.12] tracking-tight text-[#18181B] dark:text-[#F8F7F4] text-balance"
            >
              Where Warm Hospitality Meets Editorial Precision.
            </h2>
            <p className="mt-5 text-base text-[#52525B] dark:text-[#A1A1AA] leading-relaxed">
              Founded in Jaipur by {STUDIO_PROFILE.founder}, {STUDIO_PROFILE.name}{' '}
              was built on a simple conviction: great photographs are felt before they
              are posed. From grand Rajasthani weddings across Jaipur and Sikar to
              intimate newborn portraits in our Murlipura studio, we pair calm human
              warmth with cinema-grade optics and heirloom color finishing.
            </p>

            <div className="mt-8 space-y-6 border-t hairline-gold pt-7">
              {STUDIO_PILLARS.map((pillar) => (
                <div key={pillar.number} className="flex items-start gap-4">
                  <span className="font-editorial text-lg font-semibold text-[#9A7B1C] dark:text-[#D4AF37] tabular-nums shrink-0">
                    {pillar.number}.
                  </span>
                  <div>
                    <h3 className="font-editorial text-xl font-medium text-[#18181B] dark:text-[#F8F7F4]">
                      {pillar.title}
                    </h3>
                    <p className="mt-1.5 text-sm text-[#52525B] dark:text-[#A1A1AA] leading-relaxed">
                      {pillar.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-9 flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={() => onOpenBooking('Weddings')}
                className="px-6 py-3 text-sm font-semibold rounded-sm bg-[#D4AF37] text-[#0B0B0D] hover:bg-[#E1BE4C] transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4AF37]"
              >
                Schedule a Studio Visit
              </button>
              <span className="text-xs sm:text-sm text-[#52525B] dark:text-[#A1A1AA]">
                {STUDIO_PROFILE.hoursShort}
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
