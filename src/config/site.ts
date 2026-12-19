export interface NavLinkItem {
  label: string;
  href: string;
  sectionId: string;
}

export interface ContactLinkItem {
  id: string;
  label: string;
  value: string;
  href: string;
  /** Set to true once you replace the placeholder href with your live profile or email. */
  isPlaceholder?: boolean;
}

export const SITE_CONFIG = {
  brandName: 'TEJESWAR DOOLLA',
  registeredMark: '®',
  tagline: 'AI Ads · Video Editing',
  copyright: '© 2026 Tejeswar Doolla. All rights reserved.',
  hero: {
    eyebrow: 'TEJESWAR DOOLLA®',
    headlineLine1Prefix: 'AI',
    headlineLine1Italic: 'Ads',
    headlineLine1Suffix: '&',
    headlineLine2: 'Video',
    headlineLine2Italic: 'Editing.',
    subtitle: 'CREATIVE VISUALS FOR BRANDS.',
    budgetUpright: 'AI ads',
    budgetItalic: 'at 1/8th of your traditional budget.',
    ctaLabel: 'VIEW MY WORK',
    videoSrc: '/compressed_videos/01_Hero_Video/PAINTING%20STYLE.mp4',
    posterSrc: '/posters/painting_style.jpg',
    videoMeta: {
      width: 1920,
      height: 1080,
      duration: '01:07',
    },
  },
  navLinks: [
    { label: 'Home', href: '#home', sectionId: 'home' },
    { label: 'Portfolio', href: '#portfolio', sectionId: 'portfolio' },
    { label: 'Achievements', href: '#achievements', sectionId: 'achievements' },
    { label: 'Process', href: '#process', sectionId: 'process' },
    { label: 'Why AI', href: '#why-ai', sectionId: 'why-ai' },
    { label: 'Contact', href: '#contact', sectionId: 'contact' },
  ] satisfies NavLinkItem[],
  navCta: {
    label: "Let's Connect",
    href: '#contact',
  },
  about: {
    label: 'BEHIND THE WORK',
    heading: 'A little about me.',
    paragraphs: [
      "I'm Tejeswar Doolla, an AI video creator and editor focused on producing cinematic advertisements, promotional films, and visual stories.",
      'I combine creative storytelling, modern AI tools, and video editing to bring ideas to life.',
    ],
    portraitSrc: '/images/tejeswar-portrait.jpg',
    portraitAlt: 'Tejeswar Doolla — AI Ad Creator, Filmmaker & Video Editor',
  },
  contact: {
    label: 'HAVE A PROJECT IN MIND?',
    heading: "Let's create something.",
    description: "Have an idea, a brand, or a story to tell? Let's bring it to life.",
    ctaLabel: 'GET IN TOUCH',
    primaryActionHref: 'mailto:tejeswardoolla18@gmail.com',
    links: [
      {
        id: 'email',
        label: 'Email',
        value: 'tejeswardoolla18@gmail.com',
        href: 'mailto:tejeswardoolla18@gmail.com',
        isPlaceholder: false,
      },
      {
        id: 'linkedin',
        label: 'LinkedIn',
        value: 'linkedin.com/in/tejeswar-doolla-9111a3378',
        href: 'https://www.linkedin.com/in/tejeswar-doolla-9111a3378/',
        isPlaceholder: false,
      },
      {
        id: 'instagram',
        label: 'Instagram',
        value: 'Configure Instagram URL',
        href: 'https://instagram.com/',
        isPlaceholder: true,
      },
      {
        id: 'x',
        label: 'X / Twitter',
        value: 'Configure X profile URL',
        href: 'https://x.com/',
        isPlaceholder: true,
      },
    ] satisfies ContactLinkItem[],
  },
} as const;
