export interface VerifiedXPost {
  id: string;
  number: string;
  authorName: string;
  authorRole: string;
  handle: string;
  avatarUrl: string;
  fallbackAvatarUrl: string;
  quote: string;
  postUrl: string;
  publishedDate: string;
  topic: string;
}

export const INDUSTRY_PERSPECTIVES_CONFIG = {
  label: 'THE INDUSTRY IS CHANGING',
  headingLine1: 'AI is changing the way',
  headingLine2Italic: 'we make films.',
  supportingText:
    'From ideation to editing, AI is expanding creative possibilities and changing production workflows.',
  // Every post below has been directly verified against public X oEmbed & syndication metadata.
  // Text is preserved verbatim from the original public post.
  posts: [
    {
      id: 'karenxcheng-gen1',
      number: '01',
      authorName: 'Karen X. Cheng',
      authorRole: 'Creative Director & Filmmaker',
      handle: '@karenxcheng',
      avatarUrl:
        'https://pbs.twimg.com/profile_images/1586017189487747081/5VdjD-Bb_200x200.jpg',
      fallbackAvatarUrl: '/avatars/karenxcheng.jpg',
      quote:
        'Some of my early experiments with @runwayml GEN-1\n\nIt’s still early days of AI video - this tech will only get better. A whole new generation of filmmakers is gonna be able to make whatever they want on zero budget',
      postUrl: 'https://x.com/karenxcheng/status/1627721862565482496',
      publishedDate: 'Feb 20, 2023',
      topic: 'AI Filmmaking',
    },
    {
      id: 'cristobal-1staimachine',
      number: '02',
      authorName: 'Cristóbal Valenzuela',
      authorRole: 'Co-founder & CEO, Runway',
      handle: '@c_valenzuelab',
      avatarUrl:
        'https://pbs.twimg.com/profile_images/2099706914040926208/kU08toNG_200x200.jpg',
      fallbackAvatarUrl: '/avatars/c_valenzuelab.jpg',
      quote:
        '“we anticipate that the quality of videos will soon match that of photos. At that point, anyone will be able to create movies without the need for a camera, lights, or actors; they will simply interact with the AIs.”',
      postUrl: 'https://x.com/c_valenzuelab/status/1720487169997824163',
      publishedDate: 'Nov 3, 2023',
      topic: 'Future of Post-Production',
    },
    {
      id: 'runway-gen3-i2v',
      number: '03',
      authorName: 'Runway',
      authorRole: 'AI Filmmaking Platform',
      handle: '@runwayml',
      avatarUrl:
        'https://pbs.twimg.com/profile_images/1999115192232292353/zOq5-uwB_200x200.jpg',
      fallbackAvatarUrl: '/avatars/runwayml.jpg',
      quote:
        'Today we are releasing Gen-3 Alpha Image to Video. This update allows you to use any image as the first frame of your video generation, either on its own or with a text prompt for additional guidance. Image to Video is major update that greatly improves the artistic control and consistency of your generations.',
      postUrl: 'https://x.com/runwayml/status/1817963062646722880',
      publishedDate: 'Jul 29, 2024',
      topic: 'AI Filmmaking',
    },
    {
      id: 'chainrogue-openedit',
      number: '04',
      authorName: 'ChainRogue',
      authorRole: 'AI Content Creator',
      handle: '@Hopper_Jim_',
      avatarUrl:
        'https://pbs.twimg.com/profile_images/2025587454519242752/nzGkglms_200x200.jpg',
      fallbackAvatarUrl: '/avatars/Hopper_Jim_.jpg',
      quote:
        'The next big leap in AI content creation may not be better prompts, it may be letting AI handle the edit itself.\n\nVideo editing has remained one of the most time-consuming parts of my workflow, even as AI has accelerated writing, ideation, and caption creation.',
      postUrl: 'https://x.com/Hopper_Jim_/status/2084605042410111035',
      publishedDate: 'Aug 4, 2026',
      topic: 'AI Video Editing',
    },
    {
      id: 'shami-flickart',
      number: '05',
      authorName: 'Shami',
      authorRole: 'AI Video Creator',
      handle: '@ShamiWeb3',
      avatarUrl:
        'https://pbs.twimg.com/profile_images/2038642690037067776/ol3XyDR1_200x200.jpg',
      fallbackAvatarUrl: '/avatars/ShamiWeb3.jpg',
      quote:
        "Most AI video tools feel like they're fighting against your ideas.\n\nNo timelines. No limits. Just an infinite canvas, a node-based workflow, and zero lag no matter how complex the project becomes.\n\nThis is what AI filmmaking should have looked like from day one.",
      postUrl: 'https://x.com/ShamiWeb3/status/2069814128676642952',
      publishedDate: 'Jun 24, 2026',
      topic: 'Creative Workflows',
    },
    {
      id: 'sieve-autocrop',
      number: '06',
      authorName: 'Sieve',
      authorRole: 'Multimodal Video AI Lab',
      handle: '@sievedata',
      avatarUrl:
        'https://pbs.twimg.com/profile_images/2013450233380806657/sMiIrA40_200x200.png',
      fallbackAvatarUrl: '/avatars/sievedata.png',
      quote:
        'Meet Autocrop 1.0. An API for social video editing.\n\nSpeaker tracking. Auto reframing. One developer-focused API powered by the Sieve platform.',
      postUrl: 'https://x.com/sievedata/status/1786420242748711335',
      publishedDate: 'May 3, 2024',
      topic: 'AI Video Editing',
    },
  ] satisfies VerifiedXPost[],
} as const;
