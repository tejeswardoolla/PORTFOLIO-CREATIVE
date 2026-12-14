import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowRight, Maximize2, Pause, Play, Volume2, VolumeX } from 'lucide-react';
import { EDITING_SHOWCASE_CONFIG } from '../config/projects';
import { EditingTimeline3D } from './EditingTimeline3D';
import type { ActiveModalMedia } from './VideoModal';

gsap.registerPlugin(ScrollTrigger);

interface EditingShowcaseProps {
  onOpenModal: (media: ActiveModalMedia) => void;
}

export function EditingShowcase({ onOpenModal }: EditingShowcaseProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const aiNumberRef = useRef<HTMLSpanElement>(null);
  const countdownStartedRef = useRef<boolean>(false);

  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(true);
  const [activeFrameIdx, setActiveFrameIdx] = useState(0);
  const [aiHoursCount, setAiHoursCount] = useState(() =>
    typeof window !== 'undefined' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches
      ? 8
      : 40,
  );
  const [showUnderPrefix, setShowUnderPrefix] = useState(() =>
    typeof window !== 'undefined' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches,
  );
  const [isCounting, setIsCounting] = useState(false);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) {
      setAiHoursCount(8);
      setShowUnderPrefix(true);
      setIsCounting(false);
      return;
    }

    const ctx = gsap.context(() => {
      // Staggered editorial heading & section entrance
      gsap.fromTo(
        '.editing-reveal',
        { y: 24, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.85,
          stagger: 0.1,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: section,
            start: 'top 82%',
            once: true,
          },
        },
      );

      // Subtle left-to-right arrow motion between 2 DAYS and UNDER 8 HOURS
      gsap.fromTo(
        '.comparison-arrow',
        { x: -4 },
        {
          x: 6,
          duration: 1.5,
          repeat: -1,
          yoyo: true,
          ease: 'sine.inOut',
        },
      );

      // Illustrative 40 HOURS -> UNDER 8 HOURS countdown played once on viewport entry
      const counter = { val: 40 };
      let lastDigit = 40;

      gsap.to(counter, {
        val: 8,
        duration: 3.4,
        ease: 'power2.out',
        scrollTrigger: {
          trigger: '.editing-comparison',
          start: 'top 82%',
          once: true,
          onEnter: () => {
            if (!countdownStartedRef.current) {
              countdownStartedRef.current = true;
              setIsCounting(true);
            }
          },
        },
        onUpdate: () => {
          const nextDigit = Math.max(8, Math.round(counter.val));
          if (nextDigit !== lastDigit) {
            lastDigit = nextDigit;
            setAiHoursCount(nextDigit);

            const el = aiNumberRef.current;
            if (el) {
              const progress = (40 - nextDigit) / 32;
              const rollDur = 0.08 + progress * 0.14;
              gsap.fromTo(
                el,
                { y: -6, opacity: 0.68 },
                {
                  y: 0,
                  opacity: 1,
                  duration: rollDur,
                  ease: 'power2.out',
                  overwrite: 'auto',
                },
              );
            }
          }
        },
        onComplete: () => {
          setAiHoursCount(8);
          setShowUnderPrefix(true);
          setIsCounting(false);
          if (aiNumberRef.current) {
            gsap.fromTo(
              aiNumberRef.current,
              { scale: 1.05 },
              { scale: 1, duration: 0.6, ease: 'power3.out', overwrite: 'auto' },
            );
          }
        },
      });
    }, section);

    return () => ctx.revert();
  }, []);

  // Pause showcase preview automatically when scrolled out of view
  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting && !video.paused) {
            video.pause();
            setIsPlaying(false);
          }
        }
      },
      { threshold: 0.15 },
    );

    observer.observe(video);
    return () => {
      observer.disconnect();
      video.pause();
    };
  }, []);

  const togglePlay = () => {
    const video = videoRef.current;
    if (!video) return;
    if (video.paused) {
      video
        .play()
        .then(() => setIsPlaying(true))
        .catch(() => setIsPlaying(false));
    } else {
      video.pause();
      setIsPlaying(false);
    }
  };

  const toggleMute = () => {
    const video = videoRef.current;
    if (!video) return;
    const nextMuted = !isMuted;
    video.muted = nextMuted;
    setIsMuted(nextMuted);
  };

  const jumpToFrame = (idx: number) => {
    setActiveFrameIdx(idx);
    const video = videoRef.current;
    if (!video) return;
    const offsets = [9, 19, 34, 59];
    video.currentTime = offsets[idx] ?? 0;
    if (video.paused) {
      video
        .play()
        .then(() => setIsPlaying(true))
        .catch(() => {});
    }
  };

  const openFullShowreel = () => {
    const video = videoRef.current;
    if (video && !video.paused) {
      video.pause();
      setIsPlaying(false);
    }
    onOpenModal({
      title: EDITING_SHOWCASE_CONFIG.projectTitle,
      category: 'Video Editing Showreel',
      videoSrc: EDITING_SHOWCASE_CONFIG.videoSrc,
      posterSrc: EDITING_SHOWCASE_CONFIG.posterSrc,
      width: EDITING_SHOWCASE_CONFIG.width,
      height: EDITING_SHOWCASE_CONFIG.height,
      brief: EDITING_SHOWCASE_CONFIG.description,
    });
  };

  return (
    <section
      ref={sectionRef}
      aria-label="Video Editing Showcase"
      className="relative overflow-hidden border-y border-white/[0.06] bg-gradient-to-b from-[#050505] via-[#09090B] to-[#050505] py-28 md:py-36"
    >
      {/* Restrained Volumetric Champagne-Gold Studio Light */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_65%_45%_at_50%_28%,rgba(217,180,119,0.085),transparent_70%)]"
      />

      <div className="relative z-10 mx-auto max-w-[1440px] px-6 md:px-12">
        {/* 1. Main Editorial Heading */}
        <div className="mx-auto max-w-3xl text-center">
          <p className="editing-reveal text-[11px] font-medium uppercase tracking-[0.34em] text-[#9E9B95]">
            {EDITING_SHOWCASE_CONFIG.label}
          </p>

          <h2 className="editing-reveal mt-4 font-display text-[clamp(2.7rem,5.5vw,4.7rem)] font-normal leading-[1.0] tracking-[-0.02em] text-[#F2E7D5]">
            {EDITING_SHOWCASE_CONFIG.heading}
            <span className="mt-1 block italic font-normal text-[#F2E7D5]/65">
              {EDITING_SHOWCASE_CONFIG.italicLine}
            </span>
          </h2>
        </div>

        {/* 2. THE VISUAL CENTERPIECE: 2 DAYS -> UNDER 8 HOURS */}
        <div className="editing-comparison editing-reveal relative mx-auto mt-16 max-w-6xl py-6 md:mt-20">
          <div className="grid grid-cols-1 items-center gap-10 md:grid-cols-[1fr_auto_1.2fr] md:gap-10 lg:gap-14">
            {/* LEFT: Traditional Workflow — Neutral White */}
            <div className="relative flex flex-col items-center text-center">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 -z-10 mx-auto h-36 w-64 rounded-full bg-white/[0.05] blur-3xl"
              />
              <span className="text-[11px] font-medium uppercase tracking-[0.28em] text-[#9E9B95]">
                {EDITING_SHOWCASE_CONFIG.traditionalWorkflow.label}
              </span>
              <p className="mt-4 whitespace-nowrap font-display text-[clamp(2.85rem,5.2vw,5.4rem)] font-normal leading-[0.98] tracking-[-0.02em] text-white/92 [text-shadow:0_0_28px_rgba(255,255,255,0.12)]">
                2 DAYS
              </p>
            </div>

            {/* CENTER: Animated Transformation Arrow */}
            <div className="flex items-center justify-center">
              <div className="flex items-center gap-2 text-[#D9B477]/85">
                <span className="hidden h-px w-8 bg-gradient-to-r from-white/20 to-[#D9B477]/75 md:block" />
                <ArrowRight className="comparison-arrow h-5 w-5 rotate-90 md:rotate-0" />
                <span className="hidden h-px w-8 bg-gradient-to-r from-[#D9B477]/75 to-transparent md:block" />
              </div>
            </div>

            {/* RIGHT: AI-Assisted Workflow — Warm Champagne-Gold Countdown */}
            <div className="relative flex flex-col items-center text-center">
              <div
                aria-hidden="true"
                className={`pointer-events-none absolute inset-0 -z-10 mx-auto h-40 w-80 rounded-full blur-3xl transition-all duration-700 ${
                  isCounting ? 'bg-[#D9B477]/[0.24] scale-110' : 'bg-[#D9B477]/[0.15] scale-100'
                }`}
              />
              <span className="text-[11px] font-medium uppercase tracking-[0.28em] text-[#D9B477]">
                {EDITING_SHOWCASE_CONFIG.aiWorkflow.label}
              </span>
              <p className="mt-4 whitespace-nowrap font-display text-[clamp(2.85rem,5.2vw,5.4rem)] font-normal leading-[0.98] tracking-[-0.02em] text-[#F2E7D5] [text-shadow:0_0_40px_rgba(217,180,119,0.32),0_2px_20px_rgba(0,0,0,0.65)]">
                {showUnderPrefix && (
                  <span className="text-[#D9B477] transition-opacity duration-500">UNDER </span>
                )}
                <span className="inline-block overflow-hidden py-4 -my-4 px-6 -mx-6 align-baseline">
                  <span
                    ref={aiNumberRef}
                    className={`inline-block tabular-nums transition-[color,filter,text-shadow] duration-300 ${
                      isCounting
                        ? 'text-[#FFF4DE] brightness-110 [text-shadow:0_0_48px_rgba(217,180,119,0.55)]'
                        : 'text-[#D9B477] brightness-100 [text-shadow:0_0_38px_rgba(217,180,119,0.36)]'
                    }`}
                  >
                    {aiHoursCount}
                  </span>
                </span>{' '}
                <span className="text-[#F2E7D5]">HOURS</span>
              </p>
            </div>
          </div>

          <p className="mt-12 text-center font-display text-2xl italic font-normal text-[#F2E7D5]/80 md:mt-14 md:text-[1.85rem]">
            {EDITING_SHOWCASE_CONFIG.supportingLine}
          </p>
        </div>

        {/* 3. Interactive 3D NLE Workstation + Real Samsung Final.mp4 Video Showreel */}
        <div className="editing-reveal mt-16 grid grid-cols-1 items-center gap-10 lg:mt-20 lg:grid-cols-12 lg:gap-12">
          {/* Interactive 3D Timeline & Floating Preview Panels */}
          <div className="lg:col-span-8">
            <EditingTimeline3D
              frames={EDITING_SHOWCASE_CONFIG.timelineFrames}
              activeFrameIdx={activeFrameIdx}
              isPlaying={isPlaying}
              onSelectFrame={jumpToFrame}
            />
          </div>

          {/* Preserved Vertical 9:16 Samsung Final.mp4 Showreel */}
          <div className="flex flex-col items-center lg:col-span-4">
            <div className="relative w-full max-w-[290px] overflow-hidden rounded-2xl border border-[#D9B477]/35 bg-[#09090B] shadow-[0_24px_65px_rgba(0,0,0,0.85),0_0_38px_rgba(217,180,119,0.12)]">
              <div className="relative aspect-[9/16] w-full bg-black">
                <video
                  ref={videoRef}
                  src={EDITING_SHOWCASE_CONFIG.videoSrc}
                  poster={EDITING_SHOWCASE_CONFIG.posterSrc}
                  muted={isMuted}
                  loop
                  playsInline
                  preload="metadata"
                  onPlay={() => setIsPlaying(true)}
                  onPause={() => setIsPlaying(false)}
                  onClick={togglePlay}
                  className="h-full w-full cursor-pointer object-cover"
                />

                {!isPlaying && (
                  <button
                    type="button"
                    onClick={togglePlay}
                    aria-label="Play editing showreel"
                    className="absolute inset-0 flex flex-col items-center justify-center bg-black/35 transition-colors hover:bg-black/20 cursor-pointer"
                  >
                    <span className="flex h-15 w-15 items-center justify-center rounded-full border border-[#D9B477]/65 bg-black/65 text-[#F2E7D5] backdrop-blur-md transition-transform hover:scale-105">
                      <Play className="ml-0.5 h-5 w-5 fill-[#F2E7D5]" />
                    </span>
                  </button>
                )}

                <div className="pointer-events-none absolute inset-x-3 top-3 flex items-center justify-between">
                  <span className="rounded-full border border-[#D9B477]/30 bg-black/65 px-2.5 py-1 font-mono text-[10px] text-[#F2E7D5]/90 backdrop-blur-md">
                    {EDITING_SHOWCASE_CONFIG.durationLabel} · 50 FPS
                  </span>
                </div>
              </div>

              <div className="flex items-center justify-between border-t border-white/10 bg-[#0A0A0C] px-4 py-3">
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={togglePlay}
                    aria-label={isPlaying ? 'Pause showreel' : 'Play showreel'}
                    className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-white/15 bg-white/[0.06] text-[#F2E7D5] transition-colors hover:border-[#D9B477]/65 cursor-pointer"
                  >
                    {isPlaying ? (
                      <Pause className="h-3.5 w-3.5" />
                    ) : (
                      <Play className="ml-0.5 h-3.5 w-3.5" />
                    )}
                  </button>

                  <button
                    type="button"
                    onClick={toggleMute}
                    aria-label={isMuted ? 'Unmute showreel' : 'Mute showreel'}
                    className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-white/15 bg-white/[0.06] text-[#F2E7D5] transition-colors hover:border-[#D9B477]/65 cursor-pointer"
                  >
                    {isMuted ? (
                      <VolumeX className="h-3.5 w-3.5 text-[#9E9B95]" />
                    ) : (
                      <Volume2 className="h-3.5 w-3.5 text-[#D9B477]" />
                    )}
                  </button>
                </div>

                <button
                  type="button"
                  onClick={openFullShowreel}
                  className="inline-flex items-center gap-1.5 text-[11px] font-medium uppercase tracking-[0.16em] text-[#D9B477] transition-colors hover:text-[#F2E7D5] cursor-pointer"
                >
                  <span>Expand</span>
                  <Maximize2 className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
