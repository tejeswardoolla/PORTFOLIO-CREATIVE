import { useEffect, useMemo, useRef, useState } from 'react';
import { motion, useMotionValue, useReducedMotion, useSpring, useTransform } from 'framer-motion';

export interface TimelineFrameAsset {
  timecode: string;
  label: string;
  imageSrc: string;
}

interface EditingTimeline3DProps {
  frames: TimelineFrameAsset[];
  activeFrameIdx: number;
  isPlaying: boolean;
  onSelectFrame: (index: number) => void;
}

const MARKER_POSITIONS = [12, 27, 48, 78];

const V3_CLIPS = [
  { id: 'v3-1', left: 4, width: 20, label: 'Color Grade', tone: 'gold' },
  { id: 'v3-2', left: 28, width: 24, label: 'AI Relight', tone: 'plum' },
  { id: 'v3-3', left: 56, width: 32, label: 'Master LUT', tone: 'gold' },
] as const;

const V2_CLIPS = [
  { id: 'v2-1', left: 8, width: 16, label: 'Hook Type', tone: 'slate' },
  { id: 'v2-2', left: 26, width: 21, label: 'Kinetic Sync', tone: 'sage' },
  { id: 'v2-3', left: 50, width: 22, label: 'Erase Mask', tone: 'slate' },
  { id: 'v2-4', left: 75, width: 19, label: 'End Title', tone: 'sage' },
] as const;

const V1_CLIPS = [
  { id: 'v1-1', left: 2, width: 23, label: '01 · Intro Hook', cutIdx: 0 },
  { id: 'v1-2', left: 26, width: 22, label: '02 · Feature Sync', cutIdx: 1 },
  { id: 'v1-3', left: 49, width: 25, label: '03 · Fold Cutaway', cutIdx: 2 },
  { id: 'v1-4', left: 75, width: 23, label: '04 · Closing Frame', cutIdx: 3 },
] as const;

const A1_CLIPS = [
  { id: 'a1-1', left: 2, width: 32, label: 'Dialogue · Clean' },
  { id: 'a1-2', left: 36, width: 34, label: 'Dialogue · Sync' },
  { id: 'a1-3', left: 72, width: 25, label: 'Dialogue · Outro' },
] as const;

const A2_CLIPS = [
  { id: 'a2-1', left: 6, width: 42, label: 'Rhythm Bed · Stems' },
  { id: 'a2-2', left: 51, width: 45, label: 'Impact · Riser Mix' },
] as const;

function buildWaveformPath(seed: number, bars = 48): string {
  const step = 100 / bars;
  let d = '';
  for (let i = 0; i < bars; i++) {
    const x = i * step + step * 0.25;
    const norm = Math.abs(Math.sin(i * 0.65 + seed) * Math.cos(i * 0.28 + seed * 0.5));
    const h = 4 + norm * 16;
    const y = 12 - h / 2;
    d += `M${x.toFixed(2)},${y.toFixed(2)}v${h.toFixed(2)}`;
  }
  return d;
}

export function EditingTimeline3D({
  frames,
  activeFrameIdx,
  isPlaying,
  onSelectFrame,
}: EditingTimeline3DProps) {
  const stageRef = useRef<HTMLDivElement>(null);
  const prefersReducedMotion = useReducedMotion();
  const [hoveredClipId, setHoveredClipId] = useState<string | null>(null);
  const [hoveredMarkerIdx, setHoveredMarkerIdx] = useState<number | null>(null);
  const [isDesktopInteractive, setIsDesktopInteractive] = useState(false);

  // Smooth spring mouse parallax (clamped & disabled on small/touch viewports)
  const pointerX = useMotionValue(0);
  const pointerY = useMotionValue(0);
  const smoothX = useSpring(pointerX, { stiffness: 120, damping: 22, mass: 0.6 });
  const smoothY = useSpring(pointerY, { stiffness: 120, damping: 22, mass: 0.6 });

  const rotateY = useTransform(smoothX, [-1, 1], [-4.8, 4.8]);
  const rotateX = useTransform(smoothY, [-1, 1], [3.6, -3.6]);

  useEffect(() => {
    const mq = window.matchMedia('(min-width: 1024px) and (pointer: fine)');
    const update = () => setIsDesktopInteractive(mq.matches && !prefersReducedMotion);
    update();
    mq.addEventListener('change', update);
    return () => mq.removeEventListener('change', update);
  }, [prefersReducedMotion]);

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!isDesktopInteractive || !stageRef.current) return;
    const rect = stageRef.current.getBoundingClientRect();
    if (!rect.width || !rect.height) return;
    const nx = ((e.clientX - rect.left) / rect.width) * 2 - 1;
    const ny = ((e.clientY - rect.top) / rect.height) * 2 - 1;
    pointerX.set(Math.max(-1, Math.min(1, nx)));
    pointerY.set(Math.max(-1, Math.min(1, ny)));
  };

  const handlePointerLeave = () => {
    pointerX.set(0);
    pointerY.set(0);
  };

  const wavePaths = useMemo(
    () => ({
      a1: buildWaveformPath(1.2, 42),
      a2: buildWaveformPath(3.7, 54),
    }),
    [],
  );

  const playheadPercent = MARKER_POSITIONS[activeFrameIdx] ?? 12;

  const handleRulerClick = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    if (!rect.width) return;
    const pct = ((e.clientX - rect.left) / rect.width) * 100;
    let closestIdx = 0;
    let minDiff = Infinity;
    MARKER_POSITIONS.forEach((pos, idx) => {
      const diff = Math.abs(pos - pct);
      if (diff < minDiff) {
        minDiff = diff;
        closestIdx = idx;
      }
    });
    onSelectFrame(closestIdx);
  };

  return (
    <div
      ref={stageRef}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      className="relative w-full select-none py-2"
      style={{ perspective: isDesktopInteractive ? '1400px' : 'none' }}
    >
      {/* Subtle volumetric gold floor glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-10 -bottom-6 h-24 rounded-full bg-[#D9B477]/[0.08] blur-3xl"
      />

      {/* 3D Floating Workstation Assembly */}
      <motion.div
        style={{
          rotateX: isDesktopInteractive ? rotateX : 0,
          rotateY: isDesktopInteractive ? rotateY : 0,
          transformStyle: isDesktopInteractive ? 'preserve-3d' : 'flat',
        }}
        className="relative flex flex-col"
      >
        {/* Floating Nonlinear Editing (NLE) Timeline Surface */}
        <div
          style={{
            transform: isDesktopInteractive ? 'translateZ(14px)' : undefined,
            transformStyle: isDesktopInteractive ? 'preserve-3d' : 'flat',
          }}
          className="relative overflow-hidden rounded-2xl border border-[#D9B477]/22 bg-gradient-to-b from-[#121215]/95 via-[#0B0B0D]/98 to-[#070708] p-3.5 shadow-[0_32px_80px_rgba(0,0,0,0.85),inset_0_1px_0_rgba(242,231,213,0.12)] backdrop-blur-xl sm:p-5"
        >
          {/* Workstation Top Strip */}
          <div className="mb-3 flex items-center justify-between border-b border-white/[0.08] pb-2.5">
            <div className="flex items-center gap-2">
              <span className="h-2 w-2 rounded-full bg-[#D9B477]" />
              <span className="font-mono text-[10px] tracking-[0.18em] text-[#F2E7D5]/85">
                TIMELINE · SEQUENCE_01
              </span>
            </div>
            <span className="font-mono text-[10px] tracking-[0.16em] text-[#D9B477]">
              {frames[activeFrameIdx]?.timecode ?? '00:09:12'} · 50 FPS
            </span>
          </div>

          {/* Timeline Tracks + Playhead Grid */}
          <div className="relative">
            {/* Golden Vertical Playhead aligned to track lanes (offset past track label column) */}
            <div className="pointer-events-none absolute inset-y-0 left-12 right-0 z-30 sm:left-14">
              <motion.div
                aria-hidden="true"
                animate={{ left: `${playheadPercent}%` }}
                transition={{ type: 'spring', stiffness: 160, damping: 24 }}
                className="absolute top-0 bottom-0 w-px -translate-x-1/2 bg-[#D9B477] shadow-[0_0_14px_rgba(217,180,119,0.75)]"
              >
                {/* Playhead Diamond Scrub Cap */}
                <div className="absolute -top-0.5 left-1/2 h-3 w-2.5 -translate-x-1/2 bg-[#D9B477] [clip-path:polygon(0_0,100%_0,100%_55%,50%_100%,0_55%)]" />
              </motion.div>
            </div>

            {/* Timecode Ruler & Interactive Markers */}
            <div
              onClick={handleRulerClick}
              role="presentation"
              className="relative mb-2 ml-12 cursor-pointer border-b border-white/12 pb-2 sm:ml-14"
            >
              <div className="flex justify-between font-mono text-[9px] tracking-[0.08em] text-[#9E9B95]">
                <span>00:00:00</span>
                <span className="hidden sm:inline">00:15:00</span>
                <span>00:30:00</span>
                <span className="hidden sm:inline">00:45:00</span>
                <span>01:00:00</span>
                <span className="text-[#F2E7D5]/80">01:17:00</span>
              </div>

              {/* Fine SVG Ruler Ticks + Render Status Line */}
              <svg
                viewBox="0 0 1000 14"
                preserveAspectRatio="none"
                className="mt-1 h-2.5 w-full"
                aria-hidden="true"
              >
                <line x1="0" y1="13" x2="480" y2="13" stroke="rgba(125,180,130,0.6)" strokeWidth="2" />
                <line x1="480" y1="13" x2="1000" y2="13" stroke="rgba(217,180,119,0.65)" strokeWidth="2" />
                {Array.from({ length: 51 }).map((_, idx) => {
                  const x = idx * 20;
                  const major = idx % 5 === 0;
                  return (
                    <line
                      key={idx}
                      x1={x}
                      y1={major ? 1 : 6}
                      x2={x}
                      y2={11}
                      stroke={major ? 'rgba(242,231,213,0.42)' : 'rgba(255,255,255,0.16)'}
                      strokeWidth="1"
                    />
                  );
                })}
              </svg>

              {/* Interactive Editing Markers */}
              {frames.map((frame, idx) => {
                const pos = MARKER_POSITIONS[idx] ?? 20;
                const isSelected = activeFrameIdx === idx;
                const isHovered = hoveredMarkerIdx === idx;
                return (
                  <button
                    key={frame.timecode}
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      onSelectFrame(idx);
                    }}
                    onMouseEnter={() => setHoveredMarkerIdx(idx)}
                    onMouseLeave={() => setHoveredMarkerIdx(null)}
                    aria-label={`Jump to marker ${frame.label}`}
                    style={{ left: `${pos}%` }}
                    className={`absolute bottom-0.5 -translate-x-1/2 rounded-sm px-1 py-0.5 transition-all duration-200 cursor-pointer ${
                      isSelected || isHovered ? 'scale-125' : 'opacity-80 hover:opacity-100'
                    }`}
                  >
                    <span
                      className={`block h-2 w-2 rotate-45 border transition-colors ${
                        isSelected
                          ? 'border-[#F2E7D5] bg-[#D9B477] shadow-[0_0_10px_rgba(217,180,119,0.85)]'
                          : isHovered
                            ? 'border-[#D9B477] bg-[#D9B477]/70'
                            : 'border-[#D9B477]/65 bg-[#1B1916]'
                      }`}
                    />
                  </button>
                );
              })}
            </div>

            {/* Video & Audio Track Rows */}
            <div className="space-y-1.5">
              {/* V3 · Adjustment / Color Track */}
              <div className="flex items-center gap-2">
                <span className="w-10 shrink-0 font-mono text-[9px] tracking-[0.12em] text-[#9E9B95] sm:w-12">
                  V3
                </span>
                <div className="relative h-6 flex-1 rounded border border-white/[0.06] bg-black/55">
                  {V3_CLIPS.map((clip) => {
                    const hovered = hoveredClipId === clip.id;
                    return (
                      <div
                        key={clip.id}
                        onMouseEnter={() => setHoveredClipId(clip.id)}
                        onMouseLeave={() => setHoveredClipId(null)}
                        style={{
                          left: `${clip.left}%`,
                          width: `${clip.width}%`,
                          transform:
                            hovered && isDesktopInteractive
                              ? 'translateZ(18px) translateY(-1px)'
                              : 'translateZ(0px)',
                        }}
                        className={`absolute inset-y-0.5 flex items-center gap-1.5 overflow-hidden rounded-[4px] border px-2 transition-all duration-200 ${
                          clip.tone === 'gold'
                            ? 'border-[#D9B477]/35 bg-[#D9B477]/16'
                            : 'border-[#B68FB8]/35 bg-[#7D5880]/28'
                        } ${hovered ? 'border-[#D9B477] shadow-[0_6px_18px_rgba(217,180,119,0.22)]' : ''}`}
                      >
                        <span className="rounded-[2px] bg-[#D9B477]/25 px-1 font-mono text-[7px] italic text-[#F2E7D5]">
                          fx
                        </span>
                        <span className="truncate font-mono text-[8.5px] text-[#F2E7D5]/85">
                          {clip.label}
                        </span>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* V2 · Captions & Motion Track */}
              <div className="flex items-center gap-2">
                <span className="w-10 shrink-0 font-mono text-[9px] tracking-[0.12em] text-[#9E9B95] sm:w-12">
                  V2
                </span>
                <div className="relative h-7 flex-1 rounded border border-white/[0.06] bg-black/55">
                  {V2_CLIPS.map((clip) => {
                    const hovered = hoveredClipId === clip.id;
                    return (
                      <div
                        key={clip.id}
                        onMouseEnter={() => setHoveredClipId(clip.id)}
                        onMouseLeave={() => setHoveredClipId(null)}
                        style={{
                          left: `${clip.left}%`,
                          width: `${clip.width}%`,
                          transform:
                            hovered && isDesktopInteractive
                              ? 'translateZ(20px) translateY(-1px)'
                              : 'translateZ(0px)',
                        }}
                        className={`absolute inset-y-0.5 flex items-center gap-1.5 overflow-hidden rounded-[4px] border px-2 transition-all duration-200 ${
                          clip.tone === 'slate'
                            ? 'border-[#8EA9C9]/35 bg-[#465E7A]/32'
                            : 'border-[#84B8A8]/35 bg-[#3B6B5C]/30'
                        } ${hovered ? 'border-[#D9B477] shadow-[0_6px_18px_rgba(217,180,119,0.24)]' : ''}`}
                      >
                        <span className="rounded-[2px] bg-white/15 px-1 font-mono text-[7px] italic text-white/90">
                          fx
                        </span>
                        <span className="truncate font-mono text-[8.5px] text-white/85">
                          {clip.label}
                        </span>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* V1 · Primary Video Track with Real Poster Thumbnails Inside Clips */}
              <div className="flex items-center gap-2">
                <span className="w-10 shrink-0 font-mono text-[9px] font-medium tracking-[0.12em] text-[#D9B477] sm:w-12">
                  V1
                </span>
                <div className="relative h-12 flex-1 rounded border border-white/[0.08] bg-black/65 sm:h-14">
                  {V1_CLIPS.map((clip) => {
                    const frame = frames[clip.cutIdx];
                    const isSelected = activeFrameIdx === clip.cutIdx;
                    const isHovered = hoveredClipId === clip.id;
                    return (
                      <button
                        key={clip.id}
                        type="button"
                        onClick={() => onSelectFrame(clip.cutIdx)}
                        onMouseEnter={() => setHoveredClipId(clip.id)}
                        onMouseLeave={() => setHoveredClipId(null)}
                        aria-label={`Select timeline clip ${clip.label}`}
                        style={{
                          left: `${clip.left}%`,
                          width: `${clip.width}%`,
                          transform:
                            isHovered && isDesktopInteractive
                              ? 'translateZ(26px) translateY(-2px)'
                              : isSelected && isDesktopInteractive
                                ? 'translateZ(14px)'
                                : 'translateZ(0px)',
                        }}
                        className={`group absolute inset-y-0.5 flex overflow-hidden rounded-[5px] border text-left transition-all duration-250 cursor-pointer ${
                          isSelected
                            ? 'border-[#D9B477] shadow-[0_8px_24px_rgba(217,180,119,0.28)]'
                            : isHovered
                              ? 'border-[#D9B477]/80 shadow-[0_10px_26px_rgba(0,0,0,0.75)]'
                              : 'border-white/20 hover:border-[#D9B477]/70'
                        }`}
                      >
                        {frame && (
                          <img
                            src={frame.imageSrc}
                            alt={clip.label}
                            loading="lazy"
                            className="h-full w-full object-cover object-[center_26%] opacity-75 transition-opacity duration-300 group-hover:opacity-95"
                          />
                        )}
                        <div
                          aria-hidden="true"
                          className="absolute inset-0 bg-gradient-to-r from-black/75 via-black/35 to-black/70"
                        />
                        <div className="absolute inset-x-1.5 top-1 flex items-center gap-1">
                          <span className="rounded-[2px] bg-[#D9B477]/30 px-1 font-mono text-[7px] italic text-[#F2E7D5]">
                            fx
                          </span>
                          <span className="truncate font-mono text-[8px] text-[#F2E7D5]/95 sm:text-[9px]">
                            {clip.label}
                          </span>
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Divider between Video and Audio tracks */}
              <div className="ml-12 h-px bg-white/[0.1] sm:ml-14" />

              {/* A1 · Dialogue Audio Track with Animated SVG Waveforms */}
              <div className="flex items-center gap-2">
                <span className="w-10 shrink-0 font-mono text-[9px] tracking-[0.12em] text-[#9E9B95] sm:w-12">
                  A1
                </span>
                <div className="relative h-8 flex-1 rounded border border-white/[0.06] bg-black/55">
                  {A1_CLIPS.map((clip, idx) => (
                    <div
                      key={clip.id}
                      style={{ left: `${clip.left}%`, width: `${clip.width}%` }}
                      className="absolute inset-y-0.5 overflow-hidden rounded-[4px] border border-[#6EA9B0]/30 bg-[#274B52]/38 px-1.5"
                    >
                      <span className="relative z-10 block truncate font-mono text-[7.5px] text-[#D7ECEF]/80">
                        {clip.label}
                      </span>
                      <motion.svg
                        viewBox="0 0 100 24"
                        preserveAspectRatio="none"
                        animate={
                          prefersReducedMotion
                            ? undefined
                            : { scaleY: isPlaying ? [0.75, 1.15, 0.82] : [0.88, 1.0, 0.88] }
                        }
                        transition={
                          prefersReducedMotion
                            ? undefined
                            : {
                                duration: isPlaying ? 0.9 + idx * 0.15 : 3.2 + idx * 0.4,
                                repeat: Infinity,
                                ease: 'easeInOut',
                              }
                        }
                        className="absolute inset-x-1 bottom-0.5 h-5 w-[calc(100%-8px)] origin-bottom"
                        aria-hidden="true"
                      >
                        <path
                          d={wavePaths.a1}
                          stroke="rgba(165, 224, 230, 0.65)"
                          strokeWidth="1.25"
                          fill="none"
                        />
                      </motion.svg>
                    </div>
                  ))}
                </div>
              </div>

              {/* A2 · Sound Design / Music Bed Audio Track */}
              <div className="flex items-center gap-2">
                <span className="w-10 shrink-0 font-mono text-[9px] tracking-[0.12em] text-[#9E9B95] sm:w-12">
                  A2
                </span>
                <div className="relative h-8 flex-1 rounded border border-white/[0.06] bg-black/55">
                  {A2_CLIPS.map((clip, idx) => (
                    <div
                      key={clip.id}
                      style={{ left: `${clip.left}%`, width: `${clip.width}%` }}
                      className="absolute inset-y-0.5 overflow-hidden rounded-[4px] border border-[#D9B477]/28 bg-[#574931]/36 px-1.5"
                    >
                      <span className="relative z-10 block truncate font-mono text-[7.5px] text-[#F2E7D5]/80">
                        {clip.label}
                      </span>
                      <motion.svg
                        viewBox="0 0 100 24"
                        preserveAspectRatio="none"
                        animate={
                          prefersReducedMotion
                            ? undefined
                            : { scaleY: isPlaying ? [0.8, 1.18, 0.78] : [0.86, 1.0, 0.86] }
                        }
                        transition={
                          prefersReducedMotion
                            ? undefined
                            : {
                                duration: isPlaying ? 1.1 + idx * 0.2 : 3.8 + idx * 0.3,
                                repeat: Infinity,
                                ease: 'easeInOut',
                              }
                        }
                        className="absolute inset-x-1 bottom-0.5 h-5 w-[calc(100%-8px)] origin-bottom"
                        aria-hidden="true"
                      >
                        <path
                          d={wavePaths.a2}
                          stroke="rgba(217, 180, 119, 0.68)"
                          strokeWidth="1.25"
                          fill="none"
                        />
                      </motion.svg>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
