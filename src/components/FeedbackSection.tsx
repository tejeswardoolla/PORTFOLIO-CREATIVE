import { useCallback, useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { FEEDBACK_CONFIG } from '../config/feedback';

gsap.registerPlugin(ScrollTrigger);

interface FeedbackSectionProps {
  onScrollToY?: (top: number) => void;
}

export function FeedbackSection({ onScrollToY }: FeedbackSectionProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const pinStageRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const mobileScrollerRef = useRef<HTMLDivElement>(null);
  const progressBarRef = useRef<HTMLDivElement>(null);
  const scrollTriggerRef = useRef<ScrollTrigger | null>(null);
  const cardRefs = useRef<(HTMLDivElement | null)[]>([]);
  const frameRefs = useRef<(HTMLDivElement | null)[]>([]);

  const [activeIndex, setActiveIndex] = useState(0);
  const [isDesktopInteractive, setIsDesktopInteractive] = useState(false);
  const [hoveredTilt, setHoveredTilt] = useState<{ idx: number; rx: number; ry: number } | null>(
    null,
  );

  const slides = FEEDBACK_CONFIG.slides;
  const totalSlides = slides.length;

  // Intro staggered entrance
  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.feedback-hero-reveal',
        { y: 24, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.8,
          stagger: 0.08,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: section,
            start: 'top 80%',
            once: true,
          },
        },
      );
    }, section);

    return () => ctx.revert();
  }, []);

  // Desktop scroll-linked 3D horizontal gallery (GSAP ScrollTrigger + matchMedia)
  useEffect(() => {
    const stage = pinStageRef.current;
    const track = trackRef.current;
    if (!stage || !track) return;

    const mm = gsap.matchMedia();

    mm.add('(min-width: 1024px) and (prefers-reduced-motion: no-preference)', () => {
      setIsDesktopInteractive(true);

      const updateSlideDepth = (progress: number) => {
        const clamped = Math.max(0, Math.min(1, progress));
        const continuousIdx = clamped * (totalSlides - 1);
        setActiveIndex(Math.round(continuousIdx));

        if (progressBarRef.current) {
          progressBarRef.current.style.transform = `scaleX(${Math.max(0.08, clamped)})`;
        }

        slides.forEach((_, idx) => {
          const cardEl = cardRefs.current[idx];
          const frameEl = frameRefs.current[idx];
          if (!cardEl) return;

          const offset = idx - continuousIdx;
          const absDist = Math.min(1.2, Math.abs(offset));
          const scale = 1 - absDist * 0.075;
          const opacity = Math.max(0.28, 1 - absDist * 0.58);
          const rotateY = Math.max(-12, Math.min(12, offset * -10));
          const translateZ = -absDist * 70;

          cardEl.style.opacity = `${opacity}`;
          cardEl.style.transform = `perspective(1400px) translate3d(0, 0, ${translateZ}px) rotateY(${rotateY}deg) scale(${scale})`;

          if (frameEl) {
            const parallaxX = offset * 34;
            frameEl.style.transform = `translate3d(${parallaxX}px, 0, 0)`;
          }
        });
      };

      updateSlideDepth(0);

      const tween = gsap.to(track, {
        x: () => -(track.scrollWidth - stage.clientWidth),
        ease: 'none',
        scrollTrigger: {
          trigger: stage,
          pin: true,
          scrub: 0.9,
          start: 'top top',
          end: () => `+=${Math.max(window.innerWidth * 1.65, 1900)}`,
          anticipatePin: 1,
          invalidateOnRefresh: true,
          onUpdate: (self) => {
            updateSlideDepth(self.progress);
          },
        },
      });

      scrollTriggerRef.current = tween.scrollTrigger ?? null;

      return () => {
        scrollTriggerRef.current = null;
        setIsDesktopInteractive(false);
        slides.forEach((_, idx) => {
          if (cardRefs.current[idx]) {
            cardRefs.current[idx]!.style.opacity = '';
            cardRefs.current[idx]!.style.transform = '';
          }
          if (frameRefs.current[idx]) {
            frameRefs.current[idx]!.style.transform = '';
          }
        });
      };
    });

    return () => {
      mm.revert();
    };
  }, [slides, totalSlides]);

  // Mobile / reduced-motion horizontal snap active slide tracker
  useEffect(() => {
    if (isDesktopInteractive) return;
    const scroller = mobileScrollerRef.current;
    if (!scroller) return;

    const handleScroll = () => {
      const width = scroller.clientWidth;
      if (!width) return;
      const idx = Math.round(scroller.scrollLeft / width);
      setActiveIndex(Math.max(0, Math.min(totalSlides - 1, idx)));
    };

    scroller.addEventListener('scroll', handleScroll, { passive: true });
    return () => scroller.removeEventListener('scroll', handleScroll);
  }, [isDesktopInteractive, totalSlides]);

  const handleImageLoad = useCallback(() => {
    ScrollTrigger.refresh();
  }, []);

  const goToSlide = useCallback(
    (targetIdx: number) => {
      const idx = Math.max(0, Math.min(totalSlides - 1, targetIdx));
      const st = scrollTriggerRef.current;

      if (isDesktopInteractive && st) {
        const targetScroll = st.start + (st.end - st.start) * (idx / (totalSlides - 1));
        if (onScrollToY) {
          onScrollToY(targetScroll);
        } else {
          window.scrollTo({ top: targetScroll, behavior: 'smooth' });
        }
        return;
      }

      const scroller = mobileScrollerRef.current;
      if (scroller) {
        scroller.scrollTo({
          left: idx * scroller.clientWidth,
          behavior: 'smooth',
        });
      }
      setActiveIndex(idx);
    },
    [isDesktopInteractive, onScrollToY, totalSlides],
  );

  const handleFramePointerMove = (e: React.PointerEvent<HTMLDivElement>, idx: number) => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    if (e.pointerType !== 'mouse') return;
    const rect = e.currentTarget.getBoundingClientRect();
    if (!rect.width || !rect.height) return;
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    setHoveredTilt({
      idx,
      rx: Number((-ny * 5).toFixed(2)),
      ry: Number((nx * 6).toFixed(2)),
    });
  };

  const activeSlide = slides[activeIndex] ?? slides[0];

  return (
    <section
      id="feedback"
      ref={sectionRef}
      aria-label="Client Feedback"
      className="relative bg-[#050505] text-[#F5F0E8]"
    >
      {/* Subtle studio champagne-gold top aura */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-[520px] bg-[radial-gradient(ellipse_65%_55%_at_50%_15%,rgba(217,180,119,0.08),transparent_72%)]"
      />

      {/* 1. Desktop Unified Full-Viewport 3D Exhibition Stage (Heading + Track + HUD) */}
      <div
        ref={pinStageRef}
        className="relative hidden lg:flex lg:h-screen lg:min-h-[660px] lg:flex-col lg:justify-between lg:overflow-hidden lg:pt-[84px]"
      >
        {/* Warm depth vignette behind active panel */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_55%_55%_at_65%_52%,rgba(217,180,119,0.065),transparent_70%)]"
        />

        {/* Editorial Hero Header locked cleanly at top of exhibition */}
        <div className="relative z-10 mx-auto w-full max-w-[1440px] shrink-0 px-12 pt-4">
          <div className="grid grid-cols-12 items-end gap-8 border-b border-white/[0.08] pb-6">
            <div className="col-span-7">
              <p className="feedback-hero-reveal text-[11px] font-medium uppercase tracking-[0.32em] text-[#D9B477]/90">
                {FEEDBACK_CONFIG.eyebrow}
              </p>
              <h2 className="feedback-hero-reveal mt-2.5 font-display text-[clamp(2.2rem,3.9vw,3.65rem)] font-normal leading-[1.02] tracking-[-0.02em] text-[#F5F0E8]">
                {FEEDBACK_CONFIG.headingPrefix}{' '}
                <em className="italic font-normal text-[#D9B477]">
                  {FEEDBACK_CONFIG.headingEmphasis}
                </em>{' '}
                {FEEDBACK_CONFIG.headingSuffix}
              </h2>
            </div>

            <div className="feedback-hero-reveal col-span-5 flex flex-col items-end gap-2.5 text-right">
              <p className="max-w-md text-sm leading-[1.65] text-[#A7A19A]">
                {FEEDBACK_CONFIG.supportingText}
              </p>
              <div className="flex items-center gap-3 text-[10px] font-medium uppercase tracking-[0.26em] text-[#A7A19A]/75">
                <span className="h-px w-7 bg-[#D9B477]/50" />
                <span>SCROLL TO MOVE THROUGH EXHIBITION</span>
              </div>
            </div>
          </div>
        </div>

        {/* Horizontal 3-slide track directly beneath header */}
        <div className="relative flex w-full flex-1 items-center overflow-hidden">
          <div
            ref={trackRef}
            className="flex h-full w-full flex-nowrap items-center will-change-transform"
          >
            {slides.map((slide, idx) => {
              const tilt = hoveredTilt?.idx === idx ? hoveredTilt : null;
              return (
                <div
                  key={slide.id}
                  className="flex h-full w-full shrink-0 items-center px-12 py-4"
                >
                  <div
                    ref={(el) => {
                      cardRefs.current[idx] = el;
                    }}
                    className="mx-auto grid w-full max-w-[1440px] grid-cols-12 items-center gap-10 xl:gap-14 transition-opacity duration-200 will-change-transform"
                  >
                    {/* LEFT: Editorial Project Context */}
                    <div className="col-span-5 flex flex-col">
                      <div className="flex items-baseline gap-4">
                        <span className="font-display text-4xl font-normal text-[#D9B477]/75 xl:text-5xl">
                          {slide.index}
                        </span>
                        <p className="text-[11px] font-medium uppercase tracking-[0.28em] text-[#D9B477]">
                          {slide.eyebrow}
                        </p>
                      </div>

                      <h3 className="mt-4 font-display text-[clamp(2.1rem,3.1vw,3.1rem)] font-normal leading-[1.06] tracking-[-0.02em] text-[#F5F0E8]">
                        {slide.title}
                      </h3>

                      <p className="mt-4 max-w-md text-[15px] leading-[1.75] text-[#F5F0E8]/82 xl:text-base">
                        {slide.description}
                      </p>

                      <div className="mt-6 flex items-center gap-3 border-t border-white/[0.08] pt-5">
                        <span className="h-1.5 w-1.5 rounded-full bg-[#D9B477]/80" />
                        <span className="text-[11px] font-medium uppercase tracking-[0.24em] text-[#A7A19A]">
                          {slide.scopeLabel}
                        </span>
                      </div>
                    </div>

                    {/* RIGHT: Large Floating 3D Framed Original Screenshot */}
                    <div className="col-span-7">
                      <div
                        ref={(el) => {
                          frameRefs.current[idx] = el;
                        }}
                        className="will-change-transform"
                      >
                        <div
                          onPointerMove={(e) => handleFramePointerMove(e, idx)}
                          onPointerLeave={() => setHoveredTilt(null)}
                          className="group relative rounded-2xl border border-[#D9B477]/28 bg-gradient-to-b from-white/[0.06] via-[#0D0D0F]/95 to-[#09090B]/95 p-3.5 shadow-[0_32px_90px_rgba(0,0,0,0.85),0_0_0_1px_rgba(255,255,255,0.04)] backdrop-blur-xl transition-transform duration-500 ease-out xl:p-4"
                          style={{
                            transform: tilt
                              ? `perspective(1200px) rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg) translateZ(10px)`
                              : 'perspective(1200px) rotateX(0deg) rotateY(0deg) translateZ(0px)',
                          }}
                        >
                          {/* Subtle top champagne light hairline */}
                          <div
                            aria-hidden="true"
                            className="pointer-events-none absolute inset-x-10 top-0 h-px bg-gradient-to-r from-transparent via-[#D9B477]/55 to-transparent"
                          />

                          {/* Original Feedback Screenshot Container */}
                          <div className="relative overflow-hidden rounded-xl border border-white/[0.1] bg-[#0B141A] shadow-[inset_0_1px_0_rgba(255,255,255,0.06)] transition-colors group-hover:border-[#D9B477]/35">
                            <img
                              src={slide.screenshotSrc}
                              alt={slide.screenshotAlt}
                              width={slide.width}
                              height={slide.height}
                              onLoad={handleImageLoad}
                              draggable={false}
                              className="block h-auto w-full object-contain select-none"
                            />
                          </div>

                          {/* Subtle physical stage reflection */}
                          <div
                            aria-hidden="true"
                            className="pointer-events-none mx-auto mt-3 h-px w-3/4 bg-gradient-to-r from-transparent via-[#D9B477]/28 to-transparent"
                          />
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Bottom Exhibition Controls & Position Indicator */}
        <div className="relative z-20 mx-auto flex w-full max-w-[1440px] shrink-0 items-center justify-between gap-6 border-t border-white/[0.08] px-12 py-4">
          <div className="flex items-center gap-4">
            <span className="font-display text-2xl tabular-nums text-[#F5F0E8]">
              {activeSlide.index}
              <span className="mx-1 text-base text-[#A7A19A]/50">/</span>
              <span className="text-base text-[#A7A19A]/70">0{totalSlides}</span>
            </span>
            <span className="hidden text-[11px] uppercase tracking-[0.22em] text-[#A7A19A] xl:inline">
              {activeSlide.eyebrow}
            </span>
          </div>

          {/* Interactive Slide Progress Track */}
          <div className="flex max-w-md flex-1 flex-col gap-2">
            <div className="relative h-px w-full overflow-hidden bg-white/15">
              <div
                ref={progressBarRef}
                className="h-full w-full origin-left bg-[#D9B477] transition-transform duration-150 ease-out"
                style={{ transform: 'scaleX(0.08)' }}
              />
            </div>
            <div className="flex items-center justify-between">
              {slides.map((s, idx) => {
                const isCurrent = idx === activeIndex;
                return (
                  <button
                    key={s.id}
                    type="button"
                    onClick={() => goToSlide(idx)}
                    aria-label={`Jump to client feedback ${s.index}`}
                    aria-current={isCurrent ? 'step' : undefined}
                    className={`flex items-center gap-2 py-1 text-[10px] font-medium uppercase tracking-[0.2em] transition-colors ${
                      isCurrent ? 'text-[#D9B477]' : 'text-[#A7A19A]/60 hover:text-white'
                    }`}
                  >
                    <span
                      className={`h-1.5 w-1.5 rounded-full transition-all ${
                        isCurrent ? 'scale-125 bg-[#D9B477]' : 'bg-white/30'
                      }`}
                    />
                    <span>{s.index}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Prev / Next Navigation Pills */}
          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={() => goToSlide(activeIndex - 1)}
              disabled={activeIndex === 0}
              aria-label="Previous client feedback"
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-white/[0.04] text-[#F5F0E8] transition-all hover:border-[#D9B477]/50 hover:text-[#D9B477] disabled:cursor-not-allowed disabled:opacity-30"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={() => goToSlide(activeIndex + 1)}
              disabled={activeIndex === totalSlides - 1}
              aria-label="Next client feedback"
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-white/[0.04] text-[#F5F0E8] transition-all hover:border-[#D9B477]/50 hover:text-[#D9B477] disabled:cursor-not-allowed disabled:opacity-30"
            >
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      </div>

      {/* 2. Mobile & Tablet Editorial Intro + Swipeable Horizontal Exhibition */}
      <div className="relative pb-20 lg:hidden">
        <div className="mx-auto max-w-[1440px] px-6 pt-24 pb-6 sm:px-10">
          <div className="flex flex-col gap-5 border-b border-white/[0.08] pb-8">
            <p className="feedback-hero-reveal text-[11px] font-medium uppercase tracking-[0.32em] text-[#D9B477]/90">
              {FEEDBACK_CONFIG.eyebrow}
            </p>
            <h2 className="feedback-hero-reveal font-display text-[clamp(2.4rem,8vw,3.4rem)] font-normal leading-[1.03] tracking-[-0.02em] text-[#F5F0E8]">
              {FEEDBACK_CONFIG.headingPrefix}{' '}
              <em className="italic font-normal text-[#D9B477]">
                {FEEDBACK_CONFIG.headingEmphasis}
              </em>{' '}
              {FEEDBACK_CONFIG.headingSuffix}
            </h2>
            <p className="feedback-hero-reveal max-w-md text-sm leading-[1.7] text-[#A7A19A]">
              {FEEDBACK_CONFIG.supportingText}
            </p>
            <div className="feedback-hero-reveal flex items-center gap-3 text-[10px] font-medium uppercase tracking-[0.26em] text-[#A7A19A]/75">
              <span className="h-px w-7 bg-[#D9B477]/50" />
              <span>SWIPE TO EXPLORE RESPONSES</span>
            </div>
          </div>
        </div>

        <div
          ref={mobileScrollerRef}
          className="flex snap-x snap-mandatory overflow-x-auto scroll-smooth [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        >
          {slides.map((slide, idx) => (
            <article
              key={slide.id}
              className="w-full shrink-0 snap-center px-6 py-2 sm:px-10"
            >
              <div className="mx-auto flex max-w-2xl flex-col gap-5 rounded-2xl border border-white/[0.1] bg-[#0B0B0D]/90 p-5 shadow-[0_24px_60px_rgba(0,0,0,0.7)] sm:p-7">
                {/* Slide Header */}
                <div className="flex items-start justify-between gap-4 border-b border-white/[0.08] pb-4">
                  <div className="flex items-baseline gap-3">
                    <span className="font-display text-3xl text-[#D9B477]/80">
                      {slide.index}
                    </span>
                    <p className="text-[10px] font-medium uppercase tracking-[0.24em] text-[#D9B477]">
                      {slide.eyebrow}
                    </p>
                  </div>
                  <span className="shrink-0 font-mono text-[11px] text-[#A7A19A]/75">
                    0{idx + 1} / 0{totalSlides}
                  </span>
                </div>

                {/* Editorial Project Description */}
                <div>
                  <h3 className="font-display text-2xl font-normal leading-[1.12] text-[#F5F0E8] sm:text-3xl">
                    {slide.title}
                  </h3>
                  <p className="mt-3 text-sm leading-[1.75] text-[#F5F0E8]/80 sm:text-base">
                    {slide.description}
                  </p>
                </div>

                {/* Clean Original Screenshot Frame */}
                <div className="rounded-xl border border-[#D9B477]/25 bg-[#070709] p-2.5">
                  <div className="overflow-hidden rounded-lg border border-white/10 bg-[#0B141A]">
                    <img
                      src={slide.screenshotSrc}
                      alt={slide.screenshotAlt}
                      width={slide.width}
                      height={slide.height}
                      className="block h-auto w-full object-contain"
                    />
                  </div>
                </div>

                <p className="text-[10px] font-medium uppercase tracking-[0.22em] text-[#A7A19A]">
                  {slide.scopeLabel}
                </p>
              </div>
            </article>
          ))}
        </div>

        {/* Mobile Counter, Dots & Arrow Controls */}
        <div className="mt-5 flex items-center justify-between px-6 sm:px-10">
          <div className="flex items-center gap-4">
            <span className="font-display text-lg tabular-nums text-[#F5F0E8]">
              {activeSlide.index} / 0{totalSlides}
            </span>
            <div className="flex items-center gap-2">
              {slides.map((s, idx) => {
                const isCurrent = idx === activeIndex;
                return (
                  <button
                    key={`${s.id}-dot`}
                    type="button"
                    onClick={() => goToSlide(idx)}
                    aria-label={`View feedback ${s.index}`}
                    className={`h-1.5 rounded-full transition-all duration-300 ${
                      isCurrent ? 'w-7 bg-[#D9B477]' : 'w-2 bg-white/25'
                    }`}
                  />
                );
              })}
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => goToSlide(activeIndex - 1)}
              disabled={activeIndex === 0}
              aria-label="Previous feedback"
              className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/15 bg-white/[0.04] text-[#F5F0E8] disabled:opacity-30"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={() => goToSlide(activeIndex + 1)}
              disabled={activeIndex === totalSlides - 1}
              aria-label="Next feedback"
              className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/15 bg-white/[0.04] text-[#F5F0E8] disabled:opacity-30"
            >
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
