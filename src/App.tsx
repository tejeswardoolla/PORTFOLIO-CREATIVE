import { useCallback, useEffect, useRef, useState } from 'react';
import Lenis from 'lenis';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { SITE_CONFIG } from './config/site';
import type { PortfolioProject } from './config/projects';
import { Navbar } from './components/Navbar';
import { ScrollProgress } from './components/ScrollProgress';
import { HeroSection } from './components/HeroSection';
import { PortfolioSection } from './components/PortfolioSection';
import { EditingShowcase } from './components/EditingShowcase';
import { FeedbackSection } from './components/FeedbackSection';
import { ProcessSection } from './components/ProcessSection';
import { IndustryPerspectives } from './components/IndustryPerspectives';
import { AboutSection } from './components/AboutSection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { VideoModal, type ActiveModalMedia } from './components/VideoModal';

gsap.registerPlugin(ScrollTrigger);

export function App() {
  const lenisRef = useRef<Lenis | null>(null);
  const [activeSection, setActiveSection] = useState<string>('home');
  const [modalMedia, setModalMedia] = useState<ActiveModalMedia | null>(null);

  // Smooth Lenis scrolling synchronized with GSAP ScrollTrigger
  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return;

    const lenis = new Lenis({
      duration: 1.15,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      touchMultiplier: 1.4,
    });

    lenisRef.current = lenis;
    lenis.on('scroll', ScrollTrigger.update);

    const tick = (time: number) => {
      lenis.raf(time * 1000);
    };

    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    return () => {
      gsap.ticker.remove(tick);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, []);

  // Track active navigation section via IntersectionObserver
  useEffect(() => {
    const sectionIds = [...SITE_CONFIG.navLinks.map((item) => item.sectionId), 'about'];
    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);

    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id === 'about' ? 'contact' : entry.target.id);
          }
        }
      },
      {
        rootMargin: '-35% 0px -50% 0px',
        threshold: 0,
      },
    );

    for (const el of elements) {
      observer.observe(el);
    }

    return () => observer.disconnect();
  }, []);

  const handleNavigate = useCallback((href: string) => {
    const id = href.replace(/^#/, '');
    const target = document.getElementById(id);
    if (!target) return;

    if (lenisRef.current) {
      lenisRef.current.scrollTo(target, { offset: 0 });
    } else {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  }, []);

  const handleLockScroll = useCallback((locked: boolean) => {
    if (!lenisRef.current) return;
    if (locked) {
      lenisRef.current.stop();
    } else {
      lenisRef.current.start();
    }
  }, []);

  const handleScrollToY = useCallback((top: number) => {
    if (lenisRef.current) {
      lenisRef.current.scrollTo(top);
    } else {
      window.scrollTo({ top, behavior: 'smooth' });
    }
  }, []);

  const handleSelectProject = useCallback((project: PortfolioProject) => {
    setModalMedia({
      title: project.title,
      category: project.category,
      videoSrc: project.videoSrc,
      posterSrc: project.posterSrc,
      width: project.width,
      height: project.height,
      brief: project.brief,
    });
  }, []);

  return (
    <div className="relative min-h-screen bg-[#080808] text-[#F5F0E8]">
      {/* Subtle full-screen cinema film grain */}
      <div aria-hidden="true" className="film-grain fixed inset-0 z-30" />

      <ScrollProgress />
      <Navbar activeSection={activeSection} onNavigate={handleNavigate} />

      <main>
        <HeroSection onExploreWork={() => handleNavigate('#portfolio')} />
        <PortfolioSection onSelectProject={handleSelectProject} />
        <EditingShowcase onOpenModal={setModalMedia} />
        <FeedbackSection onScrollToY={handleScrollToY} />
        <ProcessSection />
        <IndustryPerspectives />
        <AboutSection />
        <ContactSection />
      </main>

      <Footer onNavigate={handleNavigate} />

      <VideoModal
        media={modalMedia}
        onClose={() => setModalMedia(null)}
        onLockScroll={handleLockScroll}
      />
    </div>
  );
}

export default App;
