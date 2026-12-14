import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowUpRight } from 'lucide-react';
import { SITE_CONFIG } from '../config/site';

gsap.registerPlugin(ScrollTrigger);

export function ContactSection() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.contact-reveal',
        { y: 26, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.85,
          stagger: 0.1,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: section,
            start: 'top 78%',
            once: true,
          },
        },
      );
    }, section);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="contact"
      ref={sectionRef}
      className="relative border-t border-white/[0.08] bg-[#11100F] py-28 md:py-36"
    >
      <div className="mx-auto max-w-[1440px] px-6 md:px-12">
        <div className="grid grid-cols-1 gap-14 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <p className="contact-reveal text-[11px] font-medium uppercase tracking-[0.28em] text-[#9E9B95]">
              {SITE_CONFIG.contact.label}
            </p>

            <h2 className="contact-reveal mt-5 font-display text-[clamp(2.8rem,6vw,5.2rem)] font-normal leading-[0.98] tracking-[-0.02em] text-white">
              Let&apos;s create{' '}
              <em className="italic font-normal text-white/65">something.</em>
            </h2>

            <p className="contact-reveal mt-6 max-w-lg text-base leading-relaxed text-[#9E9B95]">
              {SITE_CONFIG.contact.description}
            </p>

            <div className="contact-reveal mt-10">
              <a
                href={SITE_CONFIG.contact.primaryActionHref}
                className="glass-pill group inline-flex items-center gap-3 rounded-full px-8 py-4 text-xs font-medium uppercase tracking-[0.2em] text-white transition-all duration-300"
              >
                <span>{SITE_CONFIG.contact.ctaLabel}</span>
                <ArrowUpRight className="h-4 w-4 text-white/90 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>
            </div>
          </div>

          {/* Active Contact Channels */}
          <div className="contact-reveal lg:col-span-5">
            <div className="divide-y divide-white/[0.08] border-y border-white/[0.08]">
              {SITE_CONFIG.contact.links
                .filter((link) => !link.isPlaceholder)
                .map((link) => {
                const isExternal = link.href.startsWith('http');
                return (
                  <a
                    key={link.id}
                    href={link.href}
                    target={isExternal ? '_blank' : undefined}
                    rel={isExternal ? 'noopener noreferrer' : undefined}
                    className="group flex items-center justify-between py-5 transition-colors hover:text-white"
                  >
                    <div>
                      <span className="block text-[10px] font-medium uppercase tracking-[0.24em] text-[#9E9B95]">
                        {link.label}
                      </span>
                      <span className="mt-1 block text-sm font-medium text-white/90 transition-colors group-hover:text-white">
                        {link.value}
                      </span>
                    </div>

                    <ArrowUpRight className="h-4 w-4 text-[#9E9B95] transition-all duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-white" />
                  </a>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
