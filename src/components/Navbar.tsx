import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { SITE_CONFIG } from '../config/site';

interface NavbarProps {
  activeSection: string;
  onNavigate: (href: string) => void;
}

export function Navbar({ activeSection, onNavigate }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 48);
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    if (!mobileOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [mobileOpen]);

  const handleClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    setMobileOpen(false);
    onNavigate(href);
  };

  return (
    <header
      className={`fixed inset-x-0 top-0 z-40 transition-all duration-500 ${
        scrolled
          ? 'border-b border-white/[0.08] bg-[#080808]/82 backdrop-blur-xl py-3.5'
          : 'bg-gradient-to-b from-black/55 via-black/20 to-transparent py-5 md:py-6'
      }`}
    >
      <nav
        aria-label="Primary Navigation"
        className="mx-auto flex max-w-[1440px] items-center justify-between px-6 md:px-12"
      >
        {/* Brand Wordmark */}
        <a
          href="#home"
          onClick={(e) => handleClick(e, '#home')}
          className="group relative flex items-baseline gap-0.5 text-white transition-opacity hover:opacity-90"
        >
          <span className="font-display text-xl md:text-2xl font-medium tracking-[-0.01em]">
            {SITE_CONFIG.brandName}
          </span>
          <sup className="font-sans-ui text-[10px] font-medium text-white/75 ml-0.5">
            {SITE_CONFIG.registeredMark}
          </sup>
        </a>

        {/* Desktop Nav Links */}
        <ul className="hidden lg:flex items-center gap-8">
          {SITE_CONFIG.navLinks.map((item) => {
            const isActive = activeSection === item.sectionId;
            return (
              <li key={item.sectionId}>
                <a
                  href={item.href}
                  onClick={(e) => handleClick(e, item.href)}
                  className={`relative py-1.5 text-[13px] font-medium tracking-[0.03em] transition-colors duration-300 ${
                    isActive
                      ? 'text-white'
                      : 'text-white/78 hover:text-white'
                  }`}
                >
                  {item.label}
                  <span
                    className={`absolute inset-x-0 -bottom-0.5 h-px bg-white transition-transform duration-300 origin-left ${
                      isActive ? 'scale-x-100' : 'scale-x-0'
                    }`}
                  />
                </a>
              </li>
            );
          })}
        </ul>

        {/* Right CTA (solid dark pill matching reference) + Mobile Toggle */}
        <div className="flex items-center gap-3">
          <a
            href={SITE_CONFIG.navCta.href}
            onClick={(e) => handleClick(e, SITE_CONFIG.navCta.href)}
            className="hidden sm:inline-flex items-center justify-center rounded-full border border-white/12 bg-black/95 px-6 py-2.5 text-[12px] font-medium tracking-[0.02em] text-white transition-all duration-300 hover:border-white/35 hover:bg-neutral-900"
          >
            {SITE_CONFIG.navCta.label}
          </a>

          <button
            type="button"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen((prev) => !prev)}
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/20 bg-black/60 text-white backdrop-blur-md transition-colors hover:border-white/45 lg:hidden"
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </nav>

      {/* Mobile Drawer */}
      <div
        className={`lg:hidden overflow-hidden transition-all duration-400 ease-out ${
          mobileOpen
            ? 'max-h-[460px] opacity-100 border-t border-white/10 bg-[#080808]/95 backdrop-blur-2xl'
            : 'max-h-0 opacity-0 pointer-events-none'
        }`}
      >
        <div className="mx-auto flex max-w-[1440px] flex-col gap-1 px-6 py-6">
          {SITE_CONFIG.navLinks.map((item) => {
            const isActive = activeSection === item.sectionId;
            return (
              <a
                key={item.sectionId}
                href={item.href}
                onClick={(e) => handleClick(e, item.href)}
                className={`flex items-center justify-between py-3 text-base font-medium tracking-wide border-b border-white/[0.06] transition-colors ${
                  isActive ? 'text-white' : 'text-white/75 hover:text-white'
                }`}
              >
                <span>{item.label}</span>
                {isActive && <span className="h-1.5 w-1.5 rounded-full bg-white" />}
              </a>
            );
          })}
          <a
            href={SITE_CONFIG.navCta.href}
            onClick={(e) => handleClick(e, SITE_CONFIG.navCta.href)}
            className="mt-4 inline-flex items-center justify-center rounded-full border border-white/20 bg-white/10 px-6 py-3 text-sm font-medium text-white transition-colors hover:bg-white/20"
          >
            {SITE_CONFIG.navCta.label}
          </a>
        </div>
      </div>
    </header>
  );
}
