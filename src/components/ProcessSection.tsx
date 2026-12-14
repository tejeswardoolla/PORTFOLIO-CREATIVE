import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { PROCESS_CONFIG } from '../config/process';

gsap.registerPlugin(ScrollTrigger);

export function ProcessSection() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.process-intro-item',
        { y: 24, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.85,
          stagger: 0.1,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: section,
            start: 'top 76%',
            once: true,
          },
        },
      );

      gsap.fromTo(
        '.process-step-num',
        { y: 28, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.85,
          stagger: 0.12,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: '.process-grid',
            start: 'top 78%',
            once: true,
          },
        },
      );

      gsap.fromTo(
        '.process-divider',
        { scaleX: 0 },
        {
          scaleX: 1,
          duration: 0.9,
          stagger: 0.12,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: '.process-grid',
            start: 'top 78%',
            once: true,
          },
        },
      );

      gsap.fromTo(
        '.process-step-copy',
        { y: 18, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.8,
          stagger: 0.12,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: '.process-grid',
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
      id="process"
      ref={sectionRef}
      className="relative bg-black py-28 md:py-36"
    >
      <div className="mx-auto max-w-[1440px] px-6 md:px-12">
        <div className="grid grid-cols-1 gap-16 lg:grid-cols-12 lg:gap-20">
          {/* Left Column — Reference B Editorial Intro */}
          <div className="lg:col-span-4 lg:sticky lg:top-32 lg:self-start">
            <p className="process-intro-item text-[11px] font-medium uppercase tracking-[0.26em] text-[#A7A19A]/75">
              {PROCESS_CONFIG.eyebrow}
            </p>

            <h2 className="process-intro-item mt-5 font-display text-[clamp(2.5rem,4.4vw,3.8rem)] font-normal leading-[1.03] tracking-[-0.02em] text-[#F5F0E8]">
              {PROCESS_CONFIG.headingLine1}
              <span className="block italic font-normal text-[#A7A19A]/85">
                {PROCESS_CONFIG.headingLine2Italic}
              </span>
            </h2>

            <p className="process-intro-item mt-7 max-w-xs text-sm leading-relaxed text-[#A7A19A]/80">
              {PROCESS_CONFIG.description}
            </p>
          </div>

          {/* Right Column — 2x2 Numbered Steps (Pure Black, No Glass Cards) */}
          <div className="process-grid grid grid-cols-1 gap-x-14 gap-y-16 sm:grid-cols-2 lg:col-span-8">
            {PROCESS_CONFIG.steps.map((step) => (
              <div key={step.number} className="flex flex-col">
                <span className="process-step-num font-display text-5xl font-normal leading-none tracking-[-0.02em] text-[#F5F0E8]/90 md:text-[3.5rem]">
                  {step.number}
                </span>

                <div className="process-divider my-6 h-px w-full origin-left bg-white/25" />

                <div className="process-step-copy">
                  <h3 className="font-display text-2xl font-normal tracking-[-0.01em] text-[#F5F0E8] md:text-[1.75rem]">
                    {step.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-[#A7A19A]/85">
                    {step.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
