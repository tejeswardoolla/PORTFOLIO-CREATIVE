export interface FeedbackSlideItem {
  id: string;
  index: string;
  eyebrow: string;
  title: string;
  description: string;
  scopeLabel: string;
  screenshotSrc: string;
  screenshotAlt: string;
  width: number;
  height: number;
}

export const FEEDBACK_CONFIG = {
  eyebrow: 'CLIENT TESTIMONIALS',
  headingPrefix: 'Words that make',
  headingEmphasis: 'the work',
  headingSuffix: 'worthwhile.',
  supportingText:
    "Every project is a collaboration. Here's what the people behind those projects had to say.",
  slides: [
    {
      id: 'feedback-01-ai-advertisement',
      index: '01',
      eyebrow: 'FEEDBACK 01 — AI ADVERTISEMENT',
      title: 'AI Advertisement',
      description:
        'An AI-powered advertising project created for an agency, bringing the creative direction and brand vision to life.',
      scopeLabel: 'Agency Campaign · Creative Direction',
      screenshotSrc: '/feedback/feedback-01.png',
      screenshotAlt: 'Client feedback screenshot for the agency AI advertisement project',
      width: 1418,
      height: 220,
    },
    {
      id: 'feedback-02-samsung-z-fold-ultra',
      index: '02',
      eyebrow: 'FEEDBACK 02 — SAMSUNG Z FOLD ULTRA',
      title: 'Samsung Z Fold Ultra',
      description:
        "A product-focused promotional reel created for Samsung's Z Fold Ultra, combining AI visuals and cinematic editing.",
      scopeLabel: 'Promotional Reel · AI Visuals & Editing',
      screenshotSrc: '/feedback/feedback-02.png',
      screenshotAlt: 'Client feedback screenshot for the Samsung Z Fold Ultra promotional reel',
      width: 1411,
      height: 293,
    },
    {
      id: 'feedback-03-cafe-campaign',
      index: '03',
      eyebrow: 'FEEDBACK 03 — CAFE CAMPAIGN',
      title: 'Cafe Campaign',
      description:
        'A creative video campaign for Suto Cafe, bringing its products and brand identity to life through engaging visuals.',
      scopeLabel: 'Suto Cafe · Brand Video Campaign',
      screenshotSrc: '/feedback/feedback-03.png',
      screenshotAlt: 'Client feedback screenshot for the Suto Cafe video campaign',
      width: 1371,
      height: 321,
    },
  ] satisfies FeedbackSlideItem[],
};
