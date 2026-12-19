export interface PortfolioProject {
  id: string;
  number: string;
  title: string;
  category: string;
  originalFileName: string;
  videoSrc: string;
  posterSrc: string;
  width: number;
  height: number;
  aspectRatio: '16/9' | '9/16' | '3/2';
  durationLabel: string;
  objectPosition: string;
  brief: string;
}

export interface EditingShowcaseConfig {
  label: string;
  heading: string;
  italicLine: string;
  supportingLine: string;
  traditionalWorkflow: {
    label: string;
    value: string;
    detail: string;
  };
  aiWorkflow: {
    label: string;
    value: string;
    detail: string;
  };
  highlight: string;
  highlightNote: string;
  description: string;
  projectTitle: string;
  originalFileName: string;
  videoSrc: string;
  posterSrc: string;
  width: number;
  height: number;
  fps: number;
  durationLabel: string;
  timelineFrames: {
    timecode: string;
    label: string;
    imageSrc: string;
  }[];
  workflowHighlights: string[];
}

export const PORTFOLIO_SECTION_CONFIG = {
  label: 'SELECTED WORK',
  heading: 'Films made to stand out.',
  description:
    'A selection of advertisements and visual stories created for brands and businesses.',
} as const;

export const PORTFOLIO_PROJECTS: PortfolioProject[] = [
  {
    id: 'self-awareness-ad',
    number: '01',
    title: 'SELF AWARENESS AD',
    category: 'AI Advertisement / Showreel',
    originalFileName: 'PAINTING STYLE.mp4',
    videoSrc: '/compressed_videos/01_Hero_Video/PAINTING%20STYLE.mp4',
    posterSrc: '/posters/painting_style.jpg',
    width: 1920,
    height: 1080,
    aspectRatio: '16/9',
    durationLabel: '01:07',
    objectPosition: 'center 32%',
    brief: 'Stylized AI cinematic showreel blending painterly visual direction and dynamic motion.',
  },
  {
    id: 'suto-cafe',
    number: '02',
    title: 'SUTO CAFE',
    category: 'AI Advertisement',
    originalFileName: 'SUTO_AD1_HIN.mp4',
    videoSrc: '/compressed_videos/02_AI_Advertisements/SUTO_AD1_HIN.mp4',
    posterSrc: '/posters/suto_ad1_hin.jpg',
    width: 1920,
    height: 1080,
    aspectRatio: '16/9',
    durationLabel: '01:46',
    objectPosition: 'center 20%',
    brief: 'Character-driven AI commercial crafted for cafe brand storytelling in Hindi.',
  },
  {
    id: 'buzzmee',
    number: '03',
    title: 'BUZZMEE',
    category: 'AI Brand Film',
    originalFileName: 'BUZZMEE ENE FINAL.mp4',
    videoSrc: '/compressed_videos/02_AI_Advertisements/BUZZMEE%20ENE%20FINAL.mp4',
    posterSrc: '/posters/buzzmee_ene_final.jpg',
    width: 1080,
    height: 1920,
    aspectRatio: '9/16',
    durationLabel: '00:38',
    objectPosition: 'center center',
    brief: 'Vertical high-contrast brand film engineered for mobile-first attention.',
  },
  {
    id: 'swaadistha',
    number: '04',
    title: 'SWAADISHTA',
    category: 'AI Promotional Content',
    originalFileName: 'Swaadistha VLOG.mp4',
    videoSrc: '/compressed_videos/02_AI_Advertisements/Swaadistha%20VLOG.mp4',
    posterSrc: '/posters/swaadistha_vlog.jpg',
    width: 1080,
    height: 1920,
    aspectRatio: '9/16',
    durationLabel: '01:18',
    objectPosition: 'center 48%',
    brief: 'Hospitality promotional narrative blending creator presence and brand atmosphere.',
  },
];

export const EDITING_SHOWCASE_CONFIG: EditingShowcaseConfig = {
  label: 'VIDEO EDITING',
  heading: 'Video Editing.',
  italicLine: 'Every frame has a purpose.',
  supportingLine: 'Less time editing. More time creating.',
  traditionalWorkflow: {
    label: 'TRADITIONAL WORKFLOW',
    value: '2 DAYS',
    detail: 'Manual rough cuts, timeline sorting, and repetitive frame cleanup.',
  },
  aiWorkflow: {
    label: 'AI-ASSISTED WORKFLOW',
    value: 'UNDER 8 HOURS',
    detail: 'Automated rough assembly, sync, and precision human finishing.',
  },
  highlight: 'SAVE UP TO 8 HOURS.',
  highlightNote: 'Workflow time-saving estimate for repetitive tasks; scope varies by project.',
  description:
    'AI-assisted workflows make repetitive editing tasks faster, leaving more room for creative decisions.',
  projectTitle: 'Samsung Galaxy Z Fold8 — Creator Edit',
  originalFileName: 'Samsung Final.mp4',
  videoSrc: '/compressed_videos/03_Video_Editing/Samsung%20Final.mp4',
  posterSrc: '/posters/samsung_final_frame1.jpg',
  width: 1440,
  height: 2560,
  fps: 50,
  durationLabel: '01:17',
  timelineFrames: [
    {
      timecode: '00:09:12',
      label: '01 · Hook & Presenter Framing',
      imageSrc: '/posters/samsung_final_frame1.jpg',
    },
    {
      timecode: '00:19:08',
      label: '02 · Kinetic Type & Sync',
      imageSrc: '/posters/samsung_final.jpg',
    },
    {
      timecode: '00:34:27',
      label: '03 · Product Feature Cutaway',
      imageSrc: '/posters/samsung_final_frame2.jpg',
    },
    {
      timecode: '00:59:44',
      label: '04 · Pacing & Closing Frame',
      imageSrc: '/posters/samsung_final_frame3.jpg',
    },
  ],
  workflowHighlights: [
    '50fps crisp vertical mastering (1440 × 2560)',
    'AI-assisted rough cut, transcription & caption timing',
    'Human-directed pacing, sound rhythm & visual emphasis',
  ],
};
