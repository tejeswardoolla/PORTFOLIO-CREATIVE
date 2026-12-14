import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ArrowUpRight } from 'lucide-react';
import { SITE_CONFIG } from '../config/site';

interface HeroSectionProps {
  onExploreWork: () => void;
}

export function HeroSection({ onExploreWork }: HeroSectionProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const [videoReady, setVideoReady] = useState(false);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    const tryPlay = () => {
      const playPromise = video.play();
      if (playPromise !== undefined) {
        playPromise.catch(() => {});
      }
    };

    tryPlay();

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            tryPlay();
          } else {
            video.pause();
          }
        }
      },
      { threshold: 0.1 },
    );

    observer.observe(video);
    return () => {
      observer.disconnect();
      video.pause();
    };
  }, []);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return;

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });

      tl.fromTo(
        '.hero-bg-reveal',
        { scale: 1.06, opacity: 0.8 },
        { scale: 1, opacity: 1, duration: 1.4, ease: 'power2.out' },
        0,
      )
        .fromTo(
          '.hero-mask-line',
          { yPercent: 105, opacity: 0 },
          { yPercent: 0, opacity: 1, duration: 1.0, stagger: 0.14 },
          0.22,
        )
        .fromTo(
          '.hero-subtitle',
          { y: 14, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.75 },
          0.62,
        )
        .fromTo(
          '.hero-budget',
          { y: 16, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.85 },
          0.74,
        )
        .fromTo(
          '.hero-cta',
          { y: 14, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.75 },
          0.9,
        )
        .fromTo(
          '.hero-scroll-cue',
          { opacity: 0, y: 8 },
          { opacity: 1, y: 0, duration: 0.7 },
          1.05,
        );
    }, section);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="home"
      ref={sectionRef}
      className="relative flex min-h-[100svh] w-full items-center justify-center overflow-hidden bg-[#080808]"
    >
      {/* Full-viewport background video */}
      <div className="hero-bg-reveal absolute inset-0 h-full w-full">
        <img
          src={SITE_CONFIG.hero.posterSrc}
          alt="Cinematic AI film frame"
          className={`absolute inset-0 h-full w-full object-cover object-center transition-opacity duration-700 ${
            videoReady ? 'opacity-0' : 'opacity-100'
          }`}
        />
        <video
          ref={videoRef}
          src={SITE_CONFIG.hero.videoSrc}
          poster={SITE_CONFIG.hero.posterSrc}
          autoPlay
          muted
          loop
          playsInline
          preload="auto"
          onCanPlay={() => setVideoReady(true)}
          className="h-full w-full object-cover object-[50%_40%] md:object-center"
        />

        {/* Refined dark cinema scrim for crisp contrast and legibility */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-b from-black/55 via-black/32 to-[#080808]"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(0,0,0,0.28)_0%,rgba(8,8,8,0.62)_100%)]"
        />
      </div>

      {/* Centered Editorial Composition */}
      <div className="relative z-10 mx-auto flex max-w-4xl flex-col items-center px-6 pt-20 pb-16 text-center md:px-10">
        <h1 className="font-display text-[clamp(2.85rem,6.6vw,6rem)] font-normal leading-[1.12] tracking-[-0.02em] text-white [text-shadow:0_0_28px_rgba(255,255,255,0.22),0_4px_24px_rgba(0,0,0,0.65)]">
          <span className="reveal-mask pt-2 pb-4 -mt-2 -mb-3 px-4 -mx-4">
            <span className="hero-mask-line reveal-line leading-[1.15]">
              {SITE_CONFIG.hero.headlineLine1Prefix}{' '}
              <em className="italic font-normal text-white/88">
                {SITE_CONFIG.hero.headlineLine1Italic}
              </em>{' '}
              {SITE_CONFIG.hero.headlineLine1Suffix}
            </span>
          </span>
          <span className="reveal-mask pt-2 pb-5 -mt-1 -mb-3 px-4 -mx-4">
            <span className="hero-mask-line reveal-line leading-[1.18]">
              {SITE_CONFIG.hero.headlineLine2}{' '}
              <em className="italic font-normal text-white/88">
                {SITE_CONFIG.hero.headlineLine2Italic}
              </em>
            </span>
          </span>
        </h1>

        <p className="hero-subtitle mt-6 max-w-xl text-[11px] font-medium uppercase tracking-[0.3em] text-white/90 [text-shadow:0_2px_14px_rgba(0,0,0,0.65)] sm:text-xs">
          {SITE_CONFIG.hero.subtitle}
        </p>

        <p className="hero-budget mt-6 max-w-2xl font-display text-[clamp(1.45rem,2.7vw,2.25rem)] font-normal leading-[1.28] tracking-[-0.01em] text-white [text-shadow:0_0_24px_rgba(255,255,255,0.18),0_2px_18px_rgba(0,0,0,0.65)]">
          {SITE_CONFIG.hero.budgetUpright}{' '}
          <em className="italic font-normal text-white/86">
            {SITE_CONFIG.hero.budgetItalic}
          </em>
        </p>

        <div className="hero-cta mt-9 flex flex-wrap items-center justify-center gap-4">
          <button
            type="button"
            onClick={onExploreWork}
            className="glass-pill group inline-flex items-center gap-2.5 rounded-full px-9 py-4 text-xs font-medium uppercase tracking-[0.18em] text-white transition-all duration-300 cursor-pointer"
          >
            <span>{SITE_CONFIG.hero.ctaLabel}</span>
            <ArrowUpRight className="h-4 w-4 text-white/90 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </button>
        </div>
      </div>

      {/* Subtle scroll indicator */}
      <div className="hero-scroll-cue pointer-events-none absolute inset-x-0 bottom-7 z-10 mx-auto flex max-w-[1440px] items-end justify-start px-6 md:px-12">
        <div className="hidden sm:flex items-center gap-3 text-[11px] uppercase tracking-[0.22em] text-white/65">
          <span className="h-px w-8 bg-white/40" />
          <span>Scroll to explore</span>
        </div>
      </div>
    </section>
  );
}
