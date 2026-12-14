import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { INDUSTRY_PERSPECTIVES_CONFIG } from '../config/perspectives';
import { SITE_CONFIG } from '../config/site';
import { IndustryPostCard } from './IndustryPostCard';

gsap.registerPlugin(ScrollTrigger);

export function IndustryPerspectives() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.industry-header',
        { y: 20, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.65,
          stagger: 0.08,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: section,
            start: 'top 90%',
            once: true,
          },
        },
      );

      gsap.fromTo(
        '.industry-card',
        { y: 18, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.6,
          stagger: 0.05,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: '.industry-grid',
            start: 'top 92%',
            once: true,
          },
        },
      );
    }, section);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="why-ai"
      ref={sectionRef}
      className="relative overflow-hidden bg-[#11100F] py-28 md:py-36"
    >
      {/* Atmospheric dark blurred cinema frame backdrop matching Reference C */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <img
          src={SITE_CONFIG.hero.posterSrc}
          alt=""
          className="h-full w-full scale-110 object-cover opacity-20 blur-3xl saturate-50"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#080808] via-[#11100F]/82 to-[#080808]" />
      </div>

      <div className="relative z-10 mx-auto max-w-[1440px] px-6 md:px-12">
        {/* Header Matching Reference C */}
        <div className="mb-14 flex flex-col justify-between gap-8 lg:mb-16 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <p className="industry-header text-[11px] font-medium uppercase tracking-[0.28em] text-[#A7A19A]">
              {INDUSTRY_PERSPECTIVES_CONFIG.label}
            </p>
            <h2 className="industry-header mt-4 font-display text-[clamp(2.4rem,5vw,4.3rem)] font-normal leading-[1.02] tracking-[-0.02em] text-[#F5F0E8]">
              {INDUSTRY_PERSPECTIVES_CONFIG.headingLine1}
              <span className="block italic font-normal text-[#A7A19A]">
                {INDUSTRY_PERSPECTIVES_CONFIG.headingLine2Italic}
              </span>
            </h2>
          </div>

          <p className="industry-header max-w-md text-sm leading-relaxed text-[#A7A19A] lg:text-right">
            {INDUSTRY_PERSPECTIVES_CONFIG.supportingText}
          </p>
        </div>

        {/* 3-Column, 2-Row Glass Grid Matching Reference C */}
        <div className="industry-grid grid grid-cols-1 gap-px border border-white/[0.14] bg-white/[0.12] md:grid-cols-2 lg:grid-cols-3">
          {INDUSTRY_PERSPECTIVES_CONFIG.posts.map((post) => (
            <IndustryPostCard key={post.id} post={post} />
          ))}
        </div>

        <p className="mt-6 text-[11px] tracking-wide text-[#A7A19A]/70">
          Independent public posts from X · Click any card to view the original verified post.
        </p>
      </div>
    </section>
  );
}
