export interface ProcessStep {
  number: string;
  title: string;
  description: string;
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
