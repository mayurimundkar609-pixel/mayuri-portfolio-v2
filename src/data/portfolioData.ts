export type DesignThemeId =
  | 'corporate-minimal'
  | 'dark-tech-ai'
  | 'creative-agency'
  | 'luxury-editorial';

export interface DesignTemplate {
  id: DesignThemeId;
  number: string;
  name: string;
  shortName: string;
  tagline: string;
  description: string;
  bestFor: string;
  typographyLabel: string;
  paletteLabel: string;
  swatches: string[];
  image: string;
  imageAlt: string;
  layoutHighlights: string[];
  sampleSite: {
    brand: string;
    navLinks: string[];
    cta: string;
    kicker: string;
    headline: string;
    subheadline: string;
    metrics: {value: string; label: string}[];
    features: {title: string; detail: string}[];
    testimonial: {quote: string; author: string; role: string};
  };
}

export interface ProjectItem {
  id: string;
  year: string;
  title: string;
  category: string;
  summary: string;
  impact: string;
  stack: string[];
  architectureNotes: string;
}

export interface SkillGroup {
  category: string;
  items: string[];
}

export interface ClientInquiry {
  id: string;
  designId: DesignThemeId;
  designName: string;
  clientName: string;
  clientEmail: string;
  businessName: string;
  websiteType: string;
  timeline: string;
  requirements: string;
  submittedAt: string;
}

export const PERSONAL_INFO = {
  name: 'Mayuri Mundkar',
  role: 'Full-Stack Web Developer & UI Designer',
  degree: 'B.Tech in Computer Engineering',
  cgpa: '8.16 CGPA',
  email: 'mayurimundkar609@gmail.com',
  location: 'India · Available Worldwide',
  portrait: '/src/assets/images/mayuri_portrait_1796970979188.jpg',
  headline: 'Websites engineered with clarity, craft, and tailored visual identity.',
  bio: 'I am Mayuri Mundkar, a B.Tech Computer Engineering graduate (8.16 CGPA) combining clean software architecture with bespoke frontend design. Browse four distinct website styles below, test any theme live in full screen, and select the exact design direction you want me to build for your brand.',
  highlights: [
    {value: '8.16', unit: 'CGPA', label: 'B.Tech Computer Engineering'},
    {value: '04', unit: 'Styles', label: 'Full-Screen Design Templates'},
    {value: '100%', unit: 'Custom', label: 'Responsive Code & Architecture'},
    {value: '< 1s', unit: 'Speed', label: 'Performance-First Builds'},
  ],
};

export const DESIGN_TEMPLATES: DesignTemplate[] = [
  {
    id: 'corporate-minimal',
    number: '01',
    name: 'Minimalist Corporate & Clean',
    shortName: 'Corporate Minimal',
    tagline: 'Precision light-mode grid built for authority and trust',
    description:
      'Crisp white surfaces, disciplined Swiss grid proportions, hairline structural borders, and confident cobalt blue calls to action designed for high-converting business sites.',
    bestFor: 'B2B SaaS · Consulting · FinTech · Healthcare',
    typographyLabel: 'Plus Jakarta Sans & DM Sans',
    paletteLabel: 'Crisp White · Slate · Cobalt Blue',
    swatches: ['#FFFFFF', '#F1F5F9', '#2563EB', '#0F172A'],
    image: '/src/assets/images/design_corporate_minimal_1796970981398.jpg',
    imageAlt: 'Minimalist daylight corporate interior with clean architectural glass and cobalt chair',
    layoutHighlights: [
      '12-column Swiss grid alignment',
      'High-contrast editorial KPI strip',
      'Clean single-elevation card hierarchy',
    ],
    sampleSite: {
      brand: 'Northbridge Advisory',
      navLinks: ['Solutions', 'Case Studies', 'Methodology', 'Pricing'],
      cta: 'Book Strategy Call',
      kicker: 'Enterprise Operations & Digital Transformation',
      headline: 'Scalable digital systems engineered for measurable clarity.',
      subheadline:
        'We partner with high-growth technology and finance teams to simplify complex workflows, sharpen market positioning, and ship reliable web platforms.',
      metrics: [
        {value: '99.98%', label: 'Platform Uptime SLA'},
        {value: '+142%', label: 'Qualified Demo Conversion'},
        {value: '3.2 wk', label: 'Average Production Launch'},
      ],
      features: [
        {
          title: 'Modular Architecture',
          detail: 'Reusable component libraries engineered for long-term team velocity and accessibility compliance.',
        },
        {
          title: 'Executive Reporting',
          detail: 'Structured tabular dashboards and clear visual hierarchy without interface clutter.',
        },
        {
          title: 'Enterprise Security',
          detail: 'Strict input validation, role-based access patterns, and resilient cloud deployment.',
        },
      ],
      testimonial: {
        quote:
          'Switching to this clean corporate framework cut onboarding friction in half and lifted enterprise demo requests within 30 days.',
        author: 'Rohan Deshmukh',
        role: 'VP of Product, FinStack Global',
      },
    },
  },
  {
    id: 'dark-tech-ai',
    number: '02',
    name: 'Modern Dark Tech & AI',
    shortName: 'Dark Tech & AI',
    tagline: 'Futuristic obsidian canvas with glassmorphism and cyan-violet depth',
    description:
      'Deep obsidian backdrop layered with translucent glass panels, subtle cyan and violet rim lighting, tabular monospace indices, and kinetic contrast tailored for next-gen software.',
    bestFor: 'AI Products · Developer Tools · Cloud · DeepTech',
    typographyLabel: 'Outfit & JetBrains Mono',
    paletteLabel: 'Obsidian · Cyan · Electric Violet',
    swatches: ['#070B14', '#111827', '#06B6D4', '#8B5CF6'],
    image: '/src/assets/images/design_dark_tech_ai_1796970981134.jpg',
    imageAlt: 'Obsidian optical hardware prism illuminated by crisp cyan and violet studio rim light',
    layoutHighlights: [
      'Frosted glassmorphic surfaces',
      'Precision cyan & violet ambient glow',
      'Monospace telemetry & benchmark grids',
    ],
    sampleSite: {
      brand: 'Aether Compute',
      navLinks: ['Models', 'Architecture', 'Benchmarks', 'Docs'],
      cta: 'Launch Console',
      kicker: 'Distributed Inference Infrastructure',
      headline: 'Sub-millisecond intelligence at global edge scale.',
      subheadline:
        'Deploy custom neural pipelines, real-time streaming endpoints, and deterministic observability dashboards from a single unified control plane.',
      metrics: [
        {value: '14 ms', label: 'Global Median Inference'},
        {value: '4.8x', label: 'Throughput Efficiency Gain'},
        {value: '256-bit', label: 'End-to-End Encrypted Streams'},
      ],
      features: [
        {
          title: 'Neural Routing Fabric',
          detail: 'Dynamic workload orchestration across GPU clusters with zero cold-start penalties.',
        },
        {
          title: 'Live Token Telemetry',
          detail: 'Real-time latency histograms and structured throughput logs with tabular precision.',
        },
        {
          title: 'SDK-First Workflows',
          detail: 'Type-safe client bindings and instant preview environments for engineering teams.',
        },
      ],
      testimonial: {
        quote:
          'The dark glassmorphic interface gives our developer docs and interactive playground unmistakable technical authority.',
        author: 'Ananya Kulkarni',
        role: 'Founder, VectorMesh Labs',
      },
    },
  },
  {
    id: 'creative-agency',
    number: '03',
    name: 'Creative & Vibrant Agency',
    shortName: 'Vibrant Agency',
    tagline: 'Expressive warm colors, bold display type, and asymmetric rhythm',
    description:
      'Sunlit warm canvas anchored by bold terracotta, saffron gold, and deep espresso ink. Built with dynamic staggered grids and playful, memorable typography that commands attention.',
    bestFor: 'Creative Studios · Consumer Brands · Events · Creators',
    typographyLabel: 'Bricolage Grotesque & DM Sans',
    paletteLabel: 'Warm Cream · Vermilion · Saffron',
    swatches: ['#FFFBF2', '#EA580C', '#F59E0B', '#1C1917'],
    image: '/src/assets/images/design_creative_agency_1796970980723.jpg',
    imageAlt: 'Vibrant design studio flatlay with terracotta, saffron yellow, and coral sculptural forms',
    layoutHighlights: [
      'Dynamic asymmetric staggered grid',
      'Expressive display typography scale',
      'Bold tactile color-block contrasts',
    ],
    sampleSite: {
      brand: 'Marigold Studio',
      navLinks: ['Work', 'Services', 'Manifesto', 'Journal'],
      cta: 'Start a Sprint',
      kicker: 'Brand Identity & Interactive Campaigns',
      headline: 'Unapologetically bold digital stories people remember.',
      subheadline:
        'We craft vibrant web experiences, expressive visual identities, and interactive product launches that turn casual visitors into vocal fans.',
      metrics: [
        {value: '38+', label: 'Brand Launches Shipped'},
        {value: '4.2M', label: 'Campaign Impressions'},
        {value: '96%', label: 'Client Return Rate'},
      ],
      features: [
        {
          title: 'Asymmetric Art Direction',
          detail: 'Break out of cookie-cutter templates with intentional visual pacing and editorial offsets.',
        },
        {
          title: 'Interactive Storytelling',
          detail: 'Tactile micro-interactions and energetic color transitions tuned for zero layout shift.',
        },
        {
          title: 'Campaign Landing Kits',
          detail: 'Conversion-focused launch pages built to capture press, waitlists, and community buzz.',
        },
      ],
      testimonial: {
        quote:
          'Our rebrand launch tripled organic shares in week one. Visitors immediately felt the warmth and personality of our studio.',
        author: 'Kabir Mehta',
        role: 'Creative Director, Sunhouse Co.',
      },
    },
  },
  {
    id: 'luxury-editorial',
    number: '04',
    name: 'Luxury & Editorial',
    shortName: 'Luxury Editorial',
    tagline: 'Refined serif grace, warm beige & gold palette, architectural breathing room',
    description:
      'Museum-grade whitespace, refined Cormorant Garamond serif typography, warm travertine cream surfaces, and champagne gold accents crafted for prestigious, high-margin brands.',
    bestFor: 'Architecture · Fine Hospitality · Fashion · Boutique Law',
    typographyLabel: 'Cormorant Garamond & DM Sans',
    paletteLabel: 'Travertine · Champagne Gold · Espresso',
    swatches: ['#F5F0E8', '#FAF7F2', '#A67C37', '#1F1C18'],
    image: '/src/assets/images/design_luxury_editorial_1796970980155.jpg',
    imageAlt: 'Warm travertine stone plinth with brushed champagne gold vessel and linen art book',
    layoutHighlights: [
      'Editorial serif masthead & italic poise',
      'Generous museum-grade whitespace',
      'Fine hairline rules & gold accents',
    ],
    sampleSite: {
      brand: 'Atelier Aurelia',
      navLinks: ['Collections', 'Philosophy', 'Commissions', 'Atelier'],
      cta: 'Private Consultation',
      kicker: 'Bespoke Architectural & Interior Monograph',
      headline: 'Quiet permanence shaped in natural stone and warm light.',
      subheadline:
        'Curating timeless digital flagships for discerning studios, hospitality houses, and private collections where restraint is the ultimate signature.',
      metrics: [
        {value: '18', label: 'Private Commissions / Year'},
        {value: '12', label: 'International Design Honors'},
        {value: '100%', label: 'Bespoke Typographic Craft'},
      ],
      features: [
        {
          title: 'Curated Monograph Pacing',
          detail: 'Editorial column rhythms that frame photography and prose like a collector print edition.',
        },
        {
          title: 'Tactile Warm Neutrals',
          detail: 'Calibrated travertine and parchment tones paired with restrained champagne gold details.',
        },
        {
          title: 'Private Concierge Flow',
          detail: 'Discreet, frictionless appointment booking tailored for high-ticket client inquiries.',
        },
      ],
      testimonial: {
        quote:
          'Every proportion feels deliberate and unhurried. Our private client bookings rose noticeably from the very first month.',
        author: 'Meera Singhania',
        role: 'Principal Architect, Studio Vastu',
      },
    },
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'multi-style-studio',
    year: '2026',
    title: 'Client-Selectable Multi-Theme Portfolio Engine',
    category: 'Frontend Architecture · Design Systems',
    summary:
      'Interactive showcase system enabling prospective clients to inspect four distinct visual architectures in full-screen preview and submit design-specific project briefs.',
    impact: '4 live theme engines · Zero-latency modal flow',
    stack: ['React 19', 'TypeScript', 'Tailwind CSS v4', 'Motion'],
    architectureNotes:
      'Built around typed design tokens so each template renders authentic typography, spacing, and interactive components without CSS collisions.',
  },
  {
    id: 'campus-placement-portal',
    year: '2025',
    title: 'Smart Campus Placement & Resume Analyzer',
    category: 'Full-Stack Web App · Computer Engineering',
    summary:
      'Web platform engineered to parse student resumes, match technical skills against role rubrics, and streamline recruiter shortlisting for engineering cohorts.',
    impact: '65% faster shortlisting · Structured skill scoring',
    stack: ['React', 'Node.js', 'Express', 'PostgreSQL', 'REST API'],
    architectureNotes:
      'Implemented normalized relational schemas, deterministic keyword/skill extraction pipelines, and role-based student & coordinator dashboards.',
  },
  {
    id: 'realtime-task-board',
    year: '2025',
    title: 'Collaborative Sprint & Workflow Workspace',
    category: 'Web Application · State Synchronization',
    summary:
      'Responsive team workspace featuring drag-free keyboard-accessible task transitions, sprint analytics with tabular metrics, and conflict-safe state persistence.',
    impact: 'WCAG AA compliant · Sub-50ms UI transitions',
    stack: ['TypeScript', 'React', 'Tailwind CSS', 'Express', 'Local Persistence'],
    architectureNotes:
      'Designed predictable reducer-driven state updates with optimistic UI feedback and full keyboard navigation support.',
  },
  {
    id: 'commerce-storefront',
    year: '2024',
    title: 'Minimalist D2C Product Storefront & Checkout',
    category: 'E-Commerce · Performance Optimization',
    summary:
      'High-conversion storefront featuring instant category filtering, dynamic cart state, accessible drawer navigation, and mobile-first responsive grids.',
    impact: '98 Lighthouse Performance · Mobile-first checkout',
    stack: ['React', 'TypeScript', 'Tailwind CSS', 'Vite'],
    architectureNotes:
      'Focused on Core Web Vitals, lazy-loaded media fallbacks, and clean checkout validation without third-party bloat.',
  },
];

export const SKILL_GROUPS: SkillGroup[] = [
  {
    category: 'Frontend & UI Engineering',
    items: ['React 19', 'TypeScript', 'JavaScript (ES2023+)', 'Tailwind CSS', 'HTML5 & Semantic Markup', 'Responsive Grid Systems'],
  },
  {
    category: 'Backend & Databases',
    items: ['Node.js & Express', 'RESTful API Design', 'SQL & PostgreSQL', 'MongoDB / Firestore', 'Authentication & Validation'],
  },
  {
    category: 'Computer Engineering Core',
    items: ['Data Structures & Algorithms', 'Object-Oriented Programming', 'Database Management Systems', 'Operating Systems', 'Computer Networks'],
  },
  {
    category: 'Design & Delivery Workflow',
    items: ['UI/UX Prototyping', 'Design Systems & Typography', 'Git & GitHub', 'Vite & Modern Tooling', 'Accessibility (WCAG AA)'],
  },
];
