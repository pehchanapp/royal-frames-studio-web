import React, { useEffect, useRef, useState } from 'react';
import { IMPACT_STATS } from '../data/studioData';

interface AnimatedCounterProps {
  target: number;
  suffix: string;
  decimals?: number;
  active: boolean;
}

const AnimatedCounter: React.FC<AnimatedCounterProps> = ({
  target,
  suffix,
  decimals = 0,
  active,
}) => {
  const [displayValue, setDisplayValue] = useState(target);

  useEffect(() => {
    if (!active) return;
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) {
      setDisplayValue(target);
      return;
    }

    let rafId = 0;
    const duration = 900;
    const startTime = performance.now();

    const step = (now: number) => {
      const progress = Math.min(1, (now - startTime) / duration);
      const eased = 1 - Math.pow(1 - progress, 3);
      setDisplayValue(target * eased);
      if (progress < 1) {
        rafId = requestAnimationFrame(step);
      } else {
        setDisplayValue(target);
      }
    };

    rafId = requestAnimationFrame(step);
    return () => cancelAnimationFrame(rafId);
  }, [active, target]);

  return (
    <span className="tabular-nums">
      {decimals > 0 ? displayValue.toFixed(decimals) : Math.round(displayValue)}
      {suffix}
    </span>
  );
};

/**
 * Trust & Impact Counter Bar rendered immediately below the Hero section
 * with verified Google star rating and studio milestones.
 */
export const ImpactCounters: React.FC = () => {
  const sectionRef = useRef<HTMLElement | null>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const node = sectionRef.current;
    if (!node || typeof IntersectionObserver === 'undefined') {
      setIsVisible(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.2 }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={sectionRef}
      aria-label="Studio Achievements and Google Rating"
      className="bg-[#FFFFFF] dark:bg-[#141418] border-y hairline-gold"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-12">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-y-8 gap-x-6 lg:divide-x lg:divide-[#9A7B1C]/20 dark:lg:divide-[#D4AF37]/20">
          {IMPACT_STATS.map((stat, idx) => (
            <div
              key={stat.id}
              className={`${idx > 0 ? 'lg:pl-8' : ''} flex flex-col justify-center`}
            >
              <p className="font-editorial text-3xl sm:text-4xl font-semibold text-[#9A7B1C] dark:text-[#D4AF37] tracking-tight">
                <AnimatedCounter
                  target={stat.value}
                  suffix={stat.suffix}
                  decimals={stat.decimals}
                  active={isVisible}
                />
              </p>
              <p className="mt-2 text-sm font-semibold text-[#18181B] dark:text-[#F8F7F4]">
                {stat.label}
              </p>
              <p className="mt-0.5 text-xs text-[#52525B] dark:text-[#A1A1AA]">
                {stat.detail}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
