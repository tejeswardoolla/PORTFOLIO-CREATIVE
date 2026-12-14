import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { SITE_CONFIG } from '../config/site';

gsap.registerPlugin(ScrollTrigger);

export function AboutSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const portraitStageRef = useRef<HTMLDivElement>(null);
  const [cursorGlow, setCursorGlow] = useState({ x: 50, y: 50, active: false });

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return;

    const ctx = gsap.context(() => {
      // Portrait smooth scale-and-fade entrance
      gsap.fromTo(
        '.about-portrait-entrance',
        { scale: 0.92, opacity: 0 },
        {
          scale: 1,
          opacity: 1,
          duration: 1.05,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: section,
            start: 'top 78%',
            once: true,
          },
        },
      );

      // Staggered editorial text reveal
      gsap.fromTo(
        '.about-reveal',
        { y: 24, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.85,
          stagger: 0.11,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: section,
            start: 'top 76%',
            once: true,
          },
        },
      );

      // Extremely subtle concentric orbital drift
      gsap.to('.about-orbit-outer', {
        rotation: 360,
        duration: 54,
        repeat: -1,
        ease: 'none',
      });

      gsap.to('.about-orbit-inner', {
        rotation: -360,
        duration: 38,
        repeat: -1,
        ease: 'none',
      });

      // Gentle golden light sweep around the circular border
      gsap.to('.about-border-sweep', {
        rotation: 360,
        duration: 11,
        repeat: -1,
        ease: 'none',
      });
    }, section);

    return () => ctx.revert();
  }, []);

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const stage = portraitStageRef.current;
    if (!stage) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const rect = stage.getBoundingClientRect();
    if (!rect.width || !rect.height) return;
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    setCursorGlow({ x, y, active: true });
  };

  const handlePointerLeave = () => {
    setCursorGlow((prev) => ({ ...prev, active: false }));
  };

  const roleLabels = [
    'AI AD CREATOR',
    'AI FILMMAKER',
    'VIDEO EDITOR',
    'CREATIVE STORYTELLER',
  ];

  return (
    <section
      id="about"
      ref={sectionRef}
      className="relative overflow-hidden bg-black py-28 md:py-36"
    >
      {/* Subtle warm charcoal ambient depth */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_55%_60%_at_28%_50%,rgba(217,180,119,0.065),transparent_70%)]"
      />

      <div className="relative z-10 mx-auto max-w-[1440px] px-6 md:px-12">
        <div className="grid grid-cols-1 items-center gap-16 lg:grid-cols-12 lg:gap-20">
          {/* Left Column: Circular Portrait + Two Concentric Orbital Rings */}
          <div className="flex justify-center lg:col-span-5">
            <div
              ref={portraitStageRef}
              onPointerMove={handlePointerMove}
              onPointerLeave={handlePointerLeave}
              className="about-portrait-entrance group relative flex h-[290px] w-[290px] items-center justify-center sm:h-[360px] sm:w-[360px] lg:h-[420px] lg:w-[420px]"
            >
              {/* Soft golden radial bloom behind the portrait */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-[-18px] rounded-full bg-[#D9B477]/[0.13] blur-3xl transition-opacity duration-700 group-hover:opacity-90"
              />

              {/* Subtle desktop cursor-following golden glow */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-[-24px] hidden rounded-full transition-opacity duration-500 lg:block"
                style={{
                  opacity: cursorGlow.active ? 1 : 0,
                  background: `radial-gradient(220px circle at ${cursorGlow.x}% ${cursorGlow.y}%, rgba(217,180,119,0.22), transparent 70%)`,
                }}
              />

              {/* Outer Concentric Orbital Ring */}
              <div
                aria-hidden="true"
                className="about-orbit-outer pointer-events-none absolute inset-[-24px] rounded-full border border-[#D9B477]/16 sm:inset-[-30px]"
              >
                <span className="absolute top-0 left-1/2 h-1.5 w-1.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#D9B477]/65" />
              </div>

              {/* Inner Concentric Orbital Ring */}
              <div
                aria-hidden="true"
                className="about-orbit-inner pointer-events-none absolute inset-[-11px] rounded-full border border-[#D9B477]/28 sm:inset-[-14px]"
              >
                <span className="absolute bottom-0 left-1/2 h-1 w-1 -translate-x-1/2 translate-y-1/2 rounded-full bg-[#F2E7D5]/60" />
              </div>

              {/* Gentle Golden Light Sweep Masked to Circular Rim */}
              <div
                aria-hidden="true"
                className="about-border-sweep pointer-events-none absolute inset-[-1.5px] rounded-full p-[1.5px]"
                style={{
                  background:
                    'conic-gradient(from 0deg, transparent 0deg, rgba(217,180,119,0.72) 38deg, rgba(242,231,213,0.45) 56deg, transparent 96deg)',
                  WebkitMask:
                    'linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)',
                  WebkitMaskComposite: 'xor',
                  maskComposite: 'exclude',
                }}
              />

              {/* Circular Portrait Frame */}
              <div className="relative h-full w-full overflow-hidden rounded-full border border-[#D9B477]/40 bg-[#0A0A0A] shadow-[0_24px_70px_rgba(0,0,0,0.85)]">
                <img
                  src={SITE_CONFIG.about.portraitSrc}
                  alt={SITE_CONFIG.about.portraitAlt}
                  loading="lazy"
                  className="h-full w-full object-cover object-[48.5%_center] grayscale contrast-[1.05] transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 rounded-full bg-[radial-gradient(circle_at_center,transparent_62%,rgba(0,0,0,0.45)_100%)]"
                />
              </div>
            </div>
          </div>

          {/* Right Column: Editorial Typography & Role Labels */}
          <div className="lg:col-span-7">
            <p className="about-reveal text-[11px] font-medium uppercase tracking-[0.32em] text-[#D9B477]/90">
              {SITE_CONFIG.about.label}
            </p>

            <h2 className="about-reveal mt-5 font-display text-[clamp(2.5rem,5vw,4.25rem)] font-normal leading-[1.02] tracking-[-0.02em] text-[#F5F0E8]">
              A little{' '}
              <em className="italic font-normal text-[#D9B477]">about me.</em>
            </h2>

            <div className="about-reveal mt-8 max-w-2xl space-y-5">
              <p className="text-base leading-[1.8] text-white/85 md:text-lg">
                I&apos;m <span className="text-[#F5F0E8]">Tejeswar Doolla</span>, an{' '}
                <span className="text-[#D9B477]">AI video creator</span> and editor focused on
                producing cinematic advertisements, promotional films, and visual stories.
              </p>
              <p className="text-base leading-[1.8] text-white/75 md:text-lg">
                I combine <span className="text-[#F5F0E8]">creative storytelling</span>, modern AI
                tools, and video editing to bring ideas to life.
              </p>
            </div>

            <div className="about-reveal mt-11 flex flex-wrap items-center gap-x-6 gap-y-3 border-t border-white/[0.1] pt-8 text-[11px] font-medium uppercase tracking-[0.24em] text-[#A7A19A]">
              {roleLabels.map((role, idx) => (
                <span key={role} className="inline-flex items-center gap-6">
                  <span className="transition-colors duration-300 hover:text-[#D9B477]">
                    {role}
                  </span>
                  {idx < roleLabels.length - 1 && (
                    <span aria-hidden="true" className="h-1 w-1 rounded-full bg-[#D9B477]/45" />
                  )}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
