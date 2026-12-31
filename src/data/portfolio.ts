import heroPortrait from '../assets/images/hero_rakib_portrait_1798704095902.jpg';
import projectFintech from '../assets/images/project_fintech_dashboard_1798704097491.jpg';
import projectFurniture from '../assets/images/project_ecommerce_furniture_1798704098734.jpg';
import projectTravel from '../assets/images/project_travel_app_1798704098057.jpg';
import projectEditorial from '../assets/images/project_editorial_studio_1798704099954.jpg';
import projectAudio from '../assets/images/project_audio_brand_1798704099511.jpg';

export type ProjectCategory = 'All Work' | 'Web Apps' | 'UI/UX Design' | 'Brand & Web';

export interface ProjectItem {
  id: string;
  index: string;
  title: string;
  category: Exclude<ProjectCategory, 'All Work'>;
  year: string;
  client: string;
  role: string;
  duration: string;
  summary: string;
  image?: string;
  imageAlt: string;
  aspectClass: string;
  featured?: boolean;
  customVisual?: 'design-system';
  liveLabel: string;
  deliverables: string[];
  outcomeMetric: string;
  challenge: string;
  approach: string;
  outcome: string;
}

export interface MetricItem {
  value: string;
  label: string;
  detail: string;
}

export interface ServiceItem {
  number: string;
  title: string;
  description: string;
  deliverables: string;
}

export interface ExperienceItem {
  period: string;
  role: string;
  company: string;
  location: string;
  impact: string;
}

export interface TestimonialItem {
  quote: string;
  author: string;
  role: string;
  company: string;
}

export const PROFILE = {
  name: 'Rakib Hossen',
  location: 'Dhaka, Bangladesh',
  email: 'rakib55555.hossen.01@gmail.com',
  availability: 'Available for select projects in 2027',
  headline: 'Designing and building calm, resilient digital products.',
  lead: 'I am a product designer and full-stack web developer partnering with founders and engineering teams to turn complex workflows into clear, fast interfaces.',
  portrait: heroPortrait,
  portraitAlt: 'Editorial studio portrait of Rakib Hossen seated beside a sunlit window',
  socials: [
    {label: 'GitHub', href: 'https://github.com'},
    {label: 'LinkedIn', href: 'https://linkedin.com'},
    {label: 'Dribbble', href: 'https://dribbble.com'},
    {label: 'Email', href: 'mailto:rakib55555.hossen.01@gmail.com'},
  ],
};

export const HERO_METRICS: MetricItem[] = [
  {
    value: '6+',
    label: 'Years of Practice',
    detail: 'Product design & frontend engineering',
  },
  {
    value: '42',
    label: 'Products Shipped',
    detail: 'Web apps, storefronts & editorial sites',
  },
  {
    value: '18',
    label: 'Client Teams',
    detail: 'Across Bangladesh, Europe & North America',
  },
  {
    value: '98%',
    label: 'On-Time Delivery',
    detail: 'Measured across fixed-scope engagements',
  },
];

export const PROJECT_CATEGORIES: ProjectCategory[] = [
  'All Work',
  'Web Apps',
  'UI/UX Design',
  'Brand & Web',
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'northstar-wealth',
    index: '01',
    title: 'Northstar Wealth',
    category: 'Web Apps',
    year: '2026',
    client: 'Northstar Financial Ltd.',
    role: 'Lead Product Designer & Frontend Engineer',
    duration: '10 Weeks',
    summary:
      'A portfolio overview and cash-flow forecasting dashboard built for independent advisors managing multi-currency client accounts.',
    image: projectFintech,
    imageAlt: 'Silver laptop on concrete desk showing Northstar Wealth financial analytics dashboard',
    aspectClass: 'aspect-[16/10]',
    featured: true,
    liveLabel: 'Web Application',
    deliverables: ['Information Architecture', 'Design System', 'React & TypeScript Build', 'Interactive Charts'],
    outcomeMetric: '38% faster weekly portfolio review time',
    challenge:
      'Advisors were jumping between four disconnected spreadsheets and legacy brokerage portals to prepare quarterly client summaries, leading to frequent reconciliation errors.',
    approach:
      'I condensed account performance, revenue growth, and conversion trends into a single scannable canvas with strict tabular numerals, keyboard-friendly navigation, and calm visual hierarchy.',
    outcome:
      'Within three months of launch, 45,000+ active client portfolios transitioned onto the workspace, reducing average review prep time by 38%.',
  },
  {
    id: 'nordic-home',
    index: '02',
    title: 'Nordic Home',
    category: 'UI/UX Design',
    year: '2026',
    client: 'Nordic Home Studio',
    role: 'UI/UX & E-Commerce Designer',
    duration: '8 Weeks',
    summary:
      'An editorial furniture and lighting storefront emphasizing tactile material photography, calm browsing, and frictionless tablet checkout.',
    image: projectFurniture,
    imageAlt: 'Tablet resting on limestone surface displaying Nordic Home minimalist furniture store',
    aspectClass: 'aspect-[4/3]',
    liveLabel: 'E-Commerce Storefront',
    deliverables: ['Storefront UX', 'Product Detail Templates', 'Responsive Prototype', 'Visual Direction'],
    outcomeMetric: '+24% mobile and tablet conversion lift',
    challenge:
      'Their previous theme cluttered product pages with promotional banners, undermining the quiet craftsmanship of solid-oak and linen pieces.',
    approach:
      'Redesigned the catalog around generous neutral margins, honest dimension tables, and a streamlined two-step checkout flow tailored for showroom tablets.',
    outcome:
      'Post-launch analytics showed a 24% increase in completed orders on tablet and mobile alongside a 19% reduction in checkout drop-off.',
  },
  {
    id: 'amalfi-guide',
    index: '03',
    title: 'Amalfi Coastal Guide',
    category: 'UI/UX Design',
    year: '2025',
    client: 'Mare Nostrum Press',
    role: 'Product Designer',
    duration: '6 Weeks',
    summary:
      'A curated travel companion app pairing offline coastal maps, day-by-day itineraries, and editor-vetted stays across southern Italy.',
    image: projectTravel,
    imageAlt: 'Smartphone flat-lay on pale linen displaying the Amalfi Coastal Guide mobile app',
    aspectClass: 'aspect-[4/3]',
    liveLabel: 'Mobile App Concept',
    deliverables: ['Mobile UI Design', 'Interactive Flows', 'Map Layer System', 'Editorial Typography'],
    outcomeMetric: '4.9 average rating across 120 beta travelers',
    challenge:
      'Travelers visiting cliffside villages needed quick access to dining, swimming coves, and ferry timings without noisy ad-heavy travel directories.',
    approach:
      'Built a calm three-tab discovery structure—Swim, Eat, Stay—with crisp editorial photography and lightweight offline map cards readable in bright coastal sunlight.',
    outcome:
      'Tested with 120 travelers across Positano, Atrani, and Amalfi, earning a 4.9/5 usability rating and securing funding for an iOS pilot.',
  },
  {
    id: 'grid-and-tone',
    index: '04',
    title: 'Grid & Tone',
    category: 'Brand & Web',
    year: '2025',
    client: 'Grid & Tone Editions',
    role: 'Design Director & Full-Stack Developer',
    duration: '9 Weeks',
    summary:
      'A bilingual digital publishing platform and reading experience for architectural monographs, visual essays, and print edition subscriptions.',
    image: projectEditorial,
    imageAlt: 'Sunlit ash wood studio desk showing open Swiss-grid book and Grid & Tone desktop site',
    aspectClass: 'aspect-[16/10]',
    featured: true,
    liveLabel: 'Editorial Platform',
    deliverables: ['Brand Typography', 'CMS Architecture', 'Reading Experience', 'Subscription Checkout'],
    outcomeMetric: '3.2x longer average essay reading duration',
    challenge:
      'Print subscribers struggled to read dense photographic essays on small screens where traditional blog layouts broke caption pairing and rhythm.',
    approach:
      'Translated Swiss-grid print proportions directly to responsive CSS grids with balanced display headlines, pinned plate captions, and zero intrusive popups.',
    outcome:
      'Average time on essay pages tripled from 1m 40s to 5m 20s, and digital membership renewals rose to 86% across the first four quarterly issues.',
  },
  {
    id: 'kanso-acoustics',
    index: '05',
    title: 'Kanso Acoustics',
    category: 'Brand & Web',
    year: '2025',
    client: 'Kanso Audio GmbH',
    role: 'Creative Developer & Designer',
    duration: '7 Weeks',
    summary:
      'A hardware launch site and digital monograph for machined aluminum studio headphones, balancing technical clarity with sculptural restraint.',
    image: projectAudio,
    imageAlt: 'Brushed anodized aluminum studio headphones on a stone plinth for Kanso Acoustics',
    aspectClass: 'aspect-[4/3]',
    liveLabel: 'Launch Website',
    deliverables: ['Art Direction', 'Web Design', 'Frontend Engineering', 'Scroll Motion'],
    outcomeMetric: 'First production batch sold out in 9 days',
    challenge:
      'Launching an unfamiliar independent audio brand required convincing mastering engineers of build precision before they could audition the hardware in person.',
    approach:
      'Paired macro studio photography with acoustic response diagrams, transparent component specs, and understated motion that kept load time under one second.',
    outcome:
      'The launch campaign converted 6.4% of visitors into waitlist reservations and sold out the initial 1,200-unit production run in nine days.',
  },
  {
    id: 'meridian-system',
    index: '06',
    title: 'Meridian Design System',
    category: 'Web Apps',
    year: '2024',
    client: 'Meridian Software Group',
    role: 'Design Systems Engineer',
    duration: '12 Weeks',
    summary:
      'A multi-product React component library, accessible token scale, and living documentation site shared across four engineering squads.',
    imageAlt: 'Architectural typographic specimen representing Meridian Design System tokens and grid',
    aspectClass: 'aspect-[16/10]',
    featured: true,
    customVisual: 'design-system',
    liveLabel: 'Component Library',
    deliverables: ['Token Architecture', '48 React Components', 'Accessibility Audits', 'Documentation Portal'],
    outcomeMetric: '42% reduction in duplicate UI CSS and bugs',
    challenge:
      'Four product teams maintained divergent button styles, form states, and spacing scales, creating inconsistent experiences and slow QA cycles.',
    approach:
      'Established a strict semantic token foundation in CSS variables and shipped 48 WCAG AA-compliant TypeScript components with predictable spacing math.',
    outcome:
      'Adopted by 22 frontend engineers inside one quarter, cutting UI regression tickets by 42% and accelerating new feature delivery.',
  },
];

export const MARQUEE_ITEMS = [
  'Selected Works',
  'Product Design',
  'Full-Stack Engineering',
  'Design Systems',
  'Editorial Web',
  'Interactive Prototyping',
];

export const SERVICES: ServiceItem[] = [
  {
    number: '01',
    title: 'Product Design & UI Systems',
    description:
      'End-to-end interface design grounded in clear hierarchy, accessible contrast, and reusable component libraries built for scale.',
    deliverables: 'User flows · High-fidelity UI · Token systems',
  },
  {
    number: '02',
    title: 'Full-Stack Web Engineering',
    description:
      'Fast, maintainable React, TypeScript, and Node.js applications engineered with clean architecture and responsive polish.',
    deliverables: 'Frontend apps · REST APIs · Performance tuning',
  },
  {
    number: '03',
    title: 'Editorial & Brand Websites',
    description:
      'Distinctive marketing sites, product launches, and portfolios crafted to communicate credibility without template clutter.',
    deliverables: 'Art direction · Interactive motion · CMS setup',
  },
  {
    number: '04',
    title: 'Frontend Audits & Consulting',
    description:
      'Focused reviews of existing products to fix layout friction, accessibility gaps, typographic inconsistency, and rendering bottlenecks.',
    deliverables: 'UX review · Refactoring roadmap · Pair sessions',
  },
];

export const EXPERIENCE: ExperienceItem[] = [
  {
    period: '2024 — Present',
    role: 'Independent Product Designer & Developer',
    company: 'Studio Practice',
    location: 'Dhaka / Remote',
    impact:
      'Leading product design and frontend engineering engagements for fintech, SaaS, and editorial publishing teams worldwide.',
  },
  {
    period: '2022 — 2024',
    role: 'Senior Frontend Engineer',
    company: 'Meridian Software Group',
    location: 'Remote',
    impact:
      'Architected the company design system across four web applications, cutting duplicate UI code and regression defects by 42%.',
  },
  {
    period: '2020 — 2022',
    role: 'UI/UX Engineer',
    company: 'Bento Labs Digital',
    location: 'Dhaka',
    impact:
      'Delivered 16 client web applications and e-commerce storefronts from discovery wireframes through production deployment.',
  },
];

export const TESTIMONIALS: TestimonialItem[] = [
  {
    quote:
      'Rakib replaced four disjointed advisory screens with one remarkably calm dashboard. Our advisors cut weekly review prep time by more than a third in the first quarter.',
    author: 'Tariqul Islam',
    role: 'VP of Product',
    company: 'Northstar Financial Ltd.',
  },
  {
    quote:
      'Rarely do you find a developer who obsesses equally over Swiss typographic alignment and clean TypeScript architecture. Launch day ran without a single defect.',
    author: 'Hannah Lindqvist',
    role: 'Creative Director',
    company: 'Nordic Home Studio',
  },
];
