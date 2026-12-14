import { useRef, useState } from 'react';
import { ArrowUpRight, Play } from 'lucide-react';
import type { PortfolioProject } from '../config/projects';

interface ProjectCardProps {
  project: PortfolioProject;
  onSelect: (project: PortfolioProject) => void;
}

export function ProjectCard({ project, onSelect }: ProjectCardProps) {
  const previewRef = useRef<HTMLVideoElement>(null);
  const [hovered, setHovered] = useState(false);

  const handleMouseEnter = () => {
    setHovered(true);
    const vid = previewRef.current;
    if (vid) {
      vid.currentTime = 2;
      vid.play().catch(() => {});
    }
  };

  const handleMouseLeave = () => {
    setHovered(false);
    const vid = previewRef.current;
    if (vid) {
      vid.pause();
    }
  };

  return (
    <article
      className="project-card glass-card group relative flex flex-col overflow-hidden rounded-2xl transition-all duration-500 hover:-translate-y-1.5 hover:border-white/35"
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
    >
      <button
        type="button"
        onClick={() => onSelect(project)}
        aria-label={`Play ${project.title} — ${project.category}`}
        className="flex h-full w-full flex-col text-left cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-white/60"
      >
        {/* Thumbnail / Lazy Video Preview Stage */}
        <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#11100F]">
          <img
            src={project.posterSrc}
            alt={`${project.title} — ${project.category}`}
            loading="lazy"
            style={{ objectPosition: project.objectPosition }}
            className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.06]"
          />

          {/* Lazy-loaded hover motion preview */}
          <video
            ref={previewRef}
            src={hovered ? project.videoSrc : undefined}
            poster={project.posterSrc}
            muted
            loop
            playsInline
            preload="none"
            style={{ objectPosition: project.objectPosition }}
            className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-500 ${
              hovered ? 'opacity-100' : 'opacity-0 pointer-events-none'
            }`}
          />

          {/* Subtle vignette gradient */}
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-t from-[#080808]/90 via-black/15 to-black/35"
          />

          {/* Top Bar: Index + Duration Tag */}
          <div className="absolute inset-x-4 top-4 flex items-center justify-between">
            <span className="font-display text-sm tracking-[0.18em] text-white/75">
              {project.number}
            </span>
            <span className="rounded-full border border-white/15 bg-black/50 px-2.5 py-1 text-[10px] font-medium uppercase tracking-[0.16em] text-white/85 backdrop-blur-md">
              {project.durationLabel}
            </span>
          </div>

          {/* Center Animated Play Trigger */}
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="flex h-14 w-14 items-center justify-center rounded-full border border-white/35 bg-black/50 text-white backdrop-blur-md transition-all duration-400 group-hover:scale-110 group-hover:border-white/75 group-hover:bg-white/20">
              <Play className="ml-0.5 h-5 w-5 fill-white text-white transition-transform duration-300 group-hover:scale-105" />
            </div>
          </div>
        </div>

        {/* Minimal Editorial Card Footer */}
        <div className="flex flex-1 flex-col justify-between gap-4 p-6 md:p-7">
          <div className="flex items-start justify-between gap-4">
            <div>
              <p className="text-[11px] font-medium uppercase tracking-[0.22em] text-[#9E9B95]">
                {project.category}
              </p>
              <h3 className="mt-1.5 font-display text-2xl font-medium tracking-[-0.01em] text-white md:text-[1.75rem]">
                {project.title}
              </h3>
            </div>

            <span className="mt-1 inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-white/15 bg-white/[0.04] text-white/70 transition-all duration-300 group-hover:border-white/45 group-hover:text-white">
              <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </span>
          </div>

          <p className="text-sm leading-relaxed text-[#9E9B95]">{project.brief}</p>
        </div>
      </button>
    </article>
  );
}
