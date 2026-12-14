import { SITE_CONFIG } from '../config/site';

interface FooterProps {
  onNavigate: (href: string) => void;
}

export function Footer({ onNavigate }: FooterProps) {
  return (
    <footer className="border-t border-white/[0.08] bg-[#080808] py-12">
      <div className="mx-auto flex max-w-[1440px] flex-col items-start justify-between gap-6 px-6 sm:flex-row sm:items-center md:px-12">
        <div>
          <a
            href="#home"
            onClick={(e) => {
              e.preventDefault();
              onNavigate('#home');
            }}
            className="font-display text-xl font-medium tracking-[-0.01em] text-white"
          >
            {SITE_CONFIG.brandName}
            <sup className="ml-0.5 font-sans-ui text-[9px] text-white/75">
              {SITE_CONFIG.registeredMark}
            </sup>
          </a>
          <p className="mt-1 text-xs uppercase tracking-[0.2em] text-[#9E9B95]">
            {SITE_CONFIG.tagline}
          </p>
        </div>

        <p className="text-xs text-[#9E9B95]/80">{SITE_CONFIG.copyright}</p>
      </div>
    </footer>
  );
}
