export interface ProcessStep {
  number: string;
  title: string;
  description: string;
}

export interface MilestoneItem {
  id: string;
  index: string;
  category: string;
  title: string;
  detail: string;
  reference: string;
}

export const PROCESS_CONFIG = {
  eyebrow: 'HOW I WORK',
  headingLine1: 'From an idea,',
  headingLine2Italic: 'to the final frame.',
  description: 'A creative process shaped by storytelling and modern AI tools.',
  steps: [
    {
      number: '01',
      title: 'AI Ad Creation',
      description:
        'From concept to cinematic advertisement using generative AI and creative direction.',
    },
    {
      number: '02',
      title: 'Creative Development',
      description:
        'Storyboarding, visual style, and storytelling shaped around the brand.',
    },
    {
      number: '03',
      title: 'AI-Assisted Editing',
      description:
        'AI accelerates repetitive editing tasks, transitions, cleanup, and enhancements.',
    },
    {
      number: '04',
      title: 'Final Delivery',
      description:
        'A streamlined workflow designed to save up to eight hours of editing time.',
    },
  ] satisfies ProcessStep[],
};

export const ACHIEVEMENTS_CONFIG = {
  label: 'MILESTONES',
  heading: 'Work that moves forward.',
  // Verified production milestones grounded in actual portfolio deliverables.
  // Append future verified collaborations, screenings, or client releases here.
  items: [
    {
      id: 'ai-advertising',
      index: '01',
      category: 'AI ADVERTISING',
      title: 'Commercial Brand Spots',
      detail:
        'Concepted and directed original AI advertisements built for regional and digital-first audiences.',
      reference: 'Suto Cafe · Buzzmee',
    },
    {
      id: 'brand-collaborations',
      index: '02',
      category: 'BRAND COLLABORATIONS',
      title: 'Creator & Hospitality Storytelling',
      detail:
        'Delivered vertical and widescreen promotional films tailored to hospitality and product showcase narratives.',
      reference: 'Swaadistha · Buzzmee',
    },
    {
      id: 'promotional-films',
      index: '03',
      category: 'SHOWREEL & CINEMA',
      title: 'Stylized Visual Direction',
      detail:
        'Produced painterly narrative sequences balancing consistent character design with cinematic pacing.',
      reference: 'Self Awareness Ad · Suto Cafe',
    },
    {
      id: 'post-production',
      index: '04',
      category: 'VIDEO EDITING',
      title: 'AI-Assisted Post-Production',
      detail:
        'Engineered high-frame-rate commercial edits combining kinetic typography, sound pacing, and accelerated rough-cut workflows.',
      reference: 'Samsung Galaxy Z Fold8 Edit',
    },
  ] satisfies MilestoneItem[],
};
