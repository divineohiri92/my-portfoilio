export interface FeaturedProject {
  id: string;
  index: string;
  title: string;
  subtitle: string;
  category: 'Consumer Social' | 'Cognitive Assessment' | 'Hospitality & Commerce';
  liveUrl: string;
  repoUrl?: string;
  image: string;
  accent: string;
  summary: string;
  problemAndCraft: string;
  highlights: string[];
  stack: string[];
  metrics: { label: string; value: string }[];
}

export interface ConceptProject {
  title: string;
  tag: string;
  period: string;
  summary: string;
  bullets: string[];
  stack: string[];
}

export interface SkillGroup {
  category: string;
  code: string;
  items: string[];
  description: string;
}

export const PROFILE = {
  name: 'Divine Ohiri',
  role: 'AI / No-Code Developer & Software Developer',
  tagline: 'Mathematics & Computer Science student crafting live web experiences, intelligent interfaces, and practical digital products.',
  location: 'Nigeria (Lagos / Ogun)',
  phone: '+2347064400733',
  phoneDisplay: '+234 706 440 0733',
  email: 'ohiridivine92@gmail.com',
  github: 'https://github.com/divineohiri92',
  resumePath: '/Divine-Ohiri-Resume.pdf',
  availability: 'Open to internships, junior frontend / AI builder roles & freelance collaborations',
  summary:
    'Aspiring AI and No-Code Developer with a strong foundation in Mathematics and Computer Science at Mountain Top University. Experienced in taking ideas from concept to deployed web applications using modern frontend tools, AI-assisted engineering workflows, and thoughtful UI architecture.',
  education: {
    institution: 'Mountain Top University, Nigeria',
    degree: 'B.Sc. Mathematics and Computer Science',
    status: 'Undergraduate — 300 Level',
    focus: [
      'Mathematical foundations & discrete logic',
      'Algorithms, problem-solving & software design',
      'Frontend web engineering & applied AI tooling',
    ],
  },
  careerInterests: [
    'Artificial Intelligence',
    'Software Development',
    'Workflow Automation',
    'Interactive Product Design',
  ],
  strengths: [
    {
      title: 'Analytical & Critical Thinking',
      detail: 'Grounded in university-level Mathematics & Computer Science—breaking ambiguous product goals into clean, testable logic.',
    },
    {
      title: 'AI-Accelerated Execution',
      detail: 'Pairing structured prompt engineering and AI-assisted development with hands-on HTML, CSS, JavaScript, and TypeScript.',
    },
    {
      title: 'Independent Learning & Adaptability',
      detail: 'Self-driven explorer who rapidly picks up new frameworks, APIs, and deployment pipelines to ship live products.',
    },
    {
      title: 'Technical Research & Collaboration',
      detail: 'Experienced investigating third-party integrations, UX patterns, and clear product architecture from early concept to launch.',
    },
  ],
};

export const FEATURED_PROJECTS: FeaturedProject[] = [
  {
    id: 'cheryls-kitchen',
    index: '01',
    title: "Cheryl's Kitchen",
    subtitle: 'Lagos Event Catering, Small Chops & Party Jollof Platform',
    category: 'Hospitality & Commerce',
    liveUrl: 'https://cheryls-kitchen01.vercel.app/',
    repoUrl: 'https://github.com/divineohiri92/my-repository',
    image: '/projects/cheryls-kitchen.jpg',
    accent: '#68A9FF',
    summary:
      'A high-conversion culinary storefront and catering booking platform built for a Lagos kitchen serving 2,400+ plates across weddings, corporate lunches, weekly meal prep, and private dining.',
    problemAndCraft:
      'Designed around how Lagos customers actually order: transparent Naira pricing, curated dish showcases, social proof from 300+ local orders, and one-tap pre-filled WhatsApp & Telegram order flows that turn browsing directly into confirmed kitchen bookings.',
    highlights: [
      'Direct WhatsApp & phone conversion flows with pre-populated dish and guest-count messages',
      'Multi-service architecture covering Event Catering (20–500+ guests), Small Chops boxes, Weekly Meal Prep & Private Dining',
      'Editorial food gallery, transparent Naira pricing tiers, and responsive mobile-first performance',
    ],
    stack: ['JavaScript', 'Responsive UI', 'WhatsApp Commerce', 'Multi-page Routing', 'Vercel'],
    metrics: [
      { label: 'Rating Showcase', value: '4.9 ★ (300+)' },
      { label: 'Service Pillars', value: '4 Core Lines' },
      { label: 'Order Friction', value: '1-Tap WhatsApp' },
    ],
  },
  {
    id: 'tokwrapped',
    index: '02',
    title: 'TokWrapped',
    subtitle: 'Your Year on TikTok, Unfiltered — Interactive FYP Recap',
    category: 'Consumer Social',
    liveUrl: 'https://tokwrapped.vercel.app/',
    repoUrl: 'https://github.com/divineohiri92/tiktok-wrapped',
    image: '/projects/tokwrapped.jpg',
    accent: '#38BDF8',
    summary:
      'A privacy-first year-end recap web app that transforms a user’s TikTok data export or public handle into shareable “FYP Lore” story cards, watch-time eras, and scroll personalities.',
    problemAndCraft:
      'Built with zero login requirements, no TikTok passwords, and no fabricated stats. Users can either preview via public handle, upload their official data export locally, or explore an interactive sample recap (“Midnight Scroller” era, FYP loop metrics).',
    highlights: [
      'Dual-mode onboarding: instant @username public preview + client-side TikTok data upload',
      'Expressive story-driven UI cards (“Midnight Scroller”, watch counts, bedtime buffer loops)',
      'Privacy-centric architecture—no account credentials, scraping, or server-side password handling',
    ],
    stack: ['JavaScript', 'Interactive Storytelling', 'Client Data Parsing', 'Modern CSS', 'Vercel'],
    metrics: [
      { label: 'Privacy Model', value: 'Zero-Login' },
      { label: 'Input Modes', value: 'Handle + JSON' },
      { label: 'Experience', value: 'Shareable Lore' },
    ],
  },
  {
    id: 'terence-iq',
    index: '03',
    title: 'TERENCE',
    subtitle: 'Multi-Domain Cognitive Assessment (“A Brain Test With Range”)',
    category: 'Cognitive Assessment',
    liveUrl: 'https://terence-iq.vercel.app/',
    repoUrl: 'https://github.com/divineohiri92/IQ',
    image: '/projects/terence-iq.jpg',
    accent: '#A8CFFF',
    summary:
      'A 24-question, ~24-minute cognitive benchmark spanning eight distinct mental disciplines—testing pattern matrices, spatial rotation, knights & knaves logic, working memory, and processing speed without requiring advanced mathematics.',
    problemAndCraft:
      'Combines mathematical puzzle design with a sharp, editorial interface. Each of the 8 cognitive domains is scored independently so test-takers see a granular breakdown of where their reasoning excels and where working memory or speed is challenged.',
    highlights: [
      '8 scored cognitive domains: Pattern, Verbal, Spatial, Logical, Numerical, Abstract, Working Memory & Speed',
      '24 carefully structured interactive challenges with timed visual puzzles and vanishing memory grids',
      'Built in TypeScript with clean state transitions, domain-by-domain scoring, and zero calculator dependency',
    ],
    stack: ['TypeScript', 'Cognitive Logic', 'Interactive State', 'Timed Puzzles', 'Vercel'],
    metrics: [
      { label: 'Disciplines', value: '8 Domains' },
      { label: 'Assessment', value: '24 Questions' },
      { label: 'Duration', value: '≈ 24 Mins' },
    ],
  },
];

export const RESUME_PROJECTS: ConceptProject[] = [
  {
    title: 'Monee — Financial Application Project',
    tag: 'Fintech Concept & Architecture',
    period: 'Project Experience',
    summary:
      'Contributed to the product architecture and user experience exploration of a personal finance application tailored for modern money management.',
    bullets: [
      'Designed and explored user authentication flows, core financial management features, and modular app architecture.',
      'Researched third-party API integrations for KYC identity verification and Nigerian financial service rails.',
    ],
    stack: ['App Architecture', 'Auth Flows', 'Fintech Research', 'KYC APIs'],
  },
  {
    title: 'Data Analysis Learning Hub',
    tag: 'EdTech & AI-Assisted Build',
    period: 'Project Experience',
    summary:
      'Built an interactive educational web platform structured to guide beginners through foundational data analysis concepts step by step.',
    bullets: [
      'Organized curriculum content into progressive, digestible learning modules for self-paced study.',
      'Leveraged AI-assisted development workflows to rapidly prototype, iterate, and refine interactive lessons.',
    ],
    stack: ['HTML / CSS / JS', 'AI-Assisted Dev', 'Curriculum UX', 'Data Literacy'],
  },
  {
    title: 'Modern Web Development Explorations',
    tag: 'Frontend & Cloud Deployment',
    period: 'Ongoing Practice',
    summary:
      'Continuous hands-on engineering across responsive interfaces, interactive browser tools, and production cloud deployments.',
    bullets: [
      'Shipped responsive web interfaces focusing on clean typography, mobile usability, and fast load performance.',
      'Established version-control and continuous deployment workflows using VS Code, Git, GitHub, and Vercel.',
    ],
    stack: ['Responsive Design', 'Git & GitHub', 'Vercel CI/CD', 'UI Engineering'],
  },
];

export const SKILL_GROUPS: SkillGroup[] = [
  {
    category: 'Frontend Engineering',
    code: '01 / UI',
    description: 'Building responsive, accessible interfaces with semantic markup, modern styling, and interactive logic.',
    items: ['HTML5', 'CSS3 / Tailwind', 'JavaScript (ES6+)', 'TypeScript', 'Responsive Design'],
  },
  {
    category: 'AI & No-Code Development',
    code: '02 / AI',
    description: 'Turning product specifications into working software rapidly through structured prompting and AI builders.',
    items: [
      'AI-Assisted Coding',
      'Prompt Engineering',
      'AI-Powered App Development',
      'No-Code / Low-Code Builders',
      'Visual Development Tools',
    ],
  },
  {
    category: 'Programming & Data',
    code: '03 / LOGIC',
    description: 'Applying analytical reasoning from Mathematics & Computer Science to code, puzzles, and datasets.',
    items: [
      'JavaScript',
      'Python (Beginner)',
      'Basic Data Analysis',
      'Microsoft Excel',
      'Algorithmic Problem-Solving',
    ],
  },
  {
    category: 'Developer Workflow',
    code: '04 / OPS',
    description: 'Managing source code, researching technical APIs, and shipping live builds to global edge networks.',
    items: ['Visual Studio Code', 'Git', 'GitHub', 'Vercel Deployment', 'Technical Research'],
  },
];
