import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ACHIEVEMENTS_CONFIG } from '../config/process';

gsap.registerPlugin(ScrollTrigger);

export function AchievementsSection() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.milestone-row',
        { y: 24, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.8,
          stagger: 0.1,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: section,
            start: 'top 76%',
            once: true,
          },
        },
      );
    }, section);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="achievements"
      ref={sectionRef}
      className="relative bg-[#080808] py-24 md:py-32"
    >
      <div className="mx-auto max-w-[1440px] px-6 md:px-12">
        {/* Header */}
        <div className="mb-14 flex flex-col justify-between gap-6 border-b border-white/[0.08] pb-10 md:flex-row md:items-end">
          <div>
            <p className="text-[11px] font-medium uppercase tracking-[0.28em] text-[#9E9B95]">
              {ACHIEVEMENTS_CONFIG.label}
            </p>
            <h2 className="mt-4 font-display text-[clamp(2.4rem,4.8vw,4rem)] font-normal leading-[1.04] tracking-[-0.02em] text-white">
              Work that{' '}
              <em className="italic font-normal text-white/60">moves forward.</em>
            </h2>
          </div>

          <p className="max-w-sm text-sm leading-relaxed text-[#9E9B95]">
            Production milestones built across AI commercial direction, brand films, and precision video editing.
          </p>
        </div>

        {/* Minimal Editorial Ledger */}
        <div className="divide-y divide-white/[0.08]">
          {ACHIEVEMENTS_CONFIG.items.map((item) => (
            <div
              key={item.id}
              className="milestone-row group grid grid-cols-1 gap-4 py-8 transition-colors md:grid-cols-12 md:items-baseline md:gap-8 md:py-10"
            >
              <div className="flex items-baseline gap-5 md:col-span-4">
                <span className="font-display text-2xl text-white/60 md:text-3xl">
                  {item.index}
                </span>
                <div>
                  <p className="text-[10px] font-medium uppercase tracking-[0.24em] text-[#9E9B95]">
                    {item.category}
                  </p>
                  <h3 className="mt-1 font-display text-2xl font-normal text-white transition-colors group-hover:text-white/75 md:text-[1.75rem]">
                    {item.title}
                  </h3>
                </div>
              </div>

              <p className="text-sm leading-relaxed text-[#9E9B95] md:col-span-5 md:text-[15px]">
                {item.detail}
              </p>

              <div className="md:col-span-3 md:text-right">
                <span className="inline-block border-b border-white/25 pb-0.5 text-xs uppercase tracking-[0.16em] text-white/75">
                  {item.reference}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
