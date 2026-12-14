import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  PORTFOLIO_PROJECTS,
  PORTFOLIO_SECTION_CONFIG,
  type PortfolioProject,
} from '../config/projects';
import { ProjectCard } from './ProjectCard';

gsap.registerPlugin(ScrollTrigger);

interface PortfolioSectionProps {
  onSelectProject: (project: PortfolioProject) => void;
}

export function PortfolioSection({ onSelectProject }: PortfolioSectionProps) {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.portfolio-header-item',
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
        '.project-card',
        { y: 24, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.65,
          stagger: 0.07,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: '.portfolio-grid',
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
      id="portfolio"
      ref={sectionRef}
      className="relative bg-[#080808] py-24 md:py-32"
    >
      <div className="mx-auto max-w-[1440px] px-6 md:px-12">
        {/* Editorial Header */}
        <div className="mb-14 flex flex-col justify-between gap-8 lg:mb-16 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <p className="portfolio-header-item text-[11px] font-medium uppercase tracking-[0.28em] text-[#9E9B95]">
              {PORTFOLIO_SECTION_CONFIG.label}
            </p>
            <h2 className="portfolio-header-item mt-4 font-display text-[clamp(2.4rem,5vw,4.2rem)] font-normal leading-[1.03] tracking-[-0.02em] text-white">
              Films made to{' '}
              <em className="italic font-normal text-white/65">stand out.</em>
            </h2>
          </div>

          <p className="portfolio-header-item max-w-md text-sm leading-relaxed text-[#A7A19A] md:text-base">
            {PORTFOLIO_SECTION_CONFIG.description}
          </p>
        </div>

        {/* 4 Real Project Cards (2x2 Cinema Grid) */}
        <div className="portfolio-grid grid grid-cols-1 gap-7 md:grid-cols-2 lg:gap-9">
          {PORTFOLIO_PROJECTS.map((project) => (
            <ProjectCard
              key={project.id}
              project={project}
              onSelect={onSelectProject}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
