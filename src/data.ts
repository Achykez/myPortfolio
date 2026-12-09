// Skills and Social Links Data for Portfolio (TypeScript)
import type { Project } from './types/project';

export type SkillCategory = 'Frontend' | 'Backend' | 'Mobile' | 'Data' | 'Desktop' | 'AI' | 'Cloud';

export interface Skill {
  id: number;
  tech: string;
  icon: string; // Icon name, to be mapped in the UI
  category: SkillCategory;
  color?: string; // Brand color; omitted when the logo is monochrome
  isNew?: boolean;
  blurb?: string;
}

export const skills: Skill[] = [
  { id: 20, tech: 'Docker', icon: 'SiDocker', category: 'Cloud' },
  { id: 21, tech: 'AWS', icon: 'FaAws', category: 'Cloud' },
  { id: 22, tech: 'Microsoft Azure', icon: 'VscAzure', category: 'Cloud' },
  { id: 23, tech: 'GCP', icon: 'SiGooglecloud', category: 'Cloud' },
  { id: 24, tech: 'SwiftUI', icon: 'SiSwift', category: 'Mobile', isNew: true, blurb: 'Native iOS interfaces in Swift' },
  { id: 25, tech: 'Kotlin', icon: 'SiKotlin', category: 'Mobile', isNew: true, blurb: 'Native Android development' },
  { id: 26, tech: 'Jetpack Compose', icon: 'SiJetpackcompose', category: 'Mobile', isNew: true, blurb: 'Declarative native Android UI' },
  { id: 18, tech: 'Prompt engineering', icon: 'FiCpu', category: 'AI', isNew: true, blurb: 'Prompt design for AI features and workflows' },
  { id: 19, tech: 'Rust', icon: 'SiRust', category: 'Backend', isNew: true, blurb: 'Systems programming, as a side practice' },
  { id: 15, tech: 'Go', icon: 'SiGo', category: 'Backend', color: '#00ADD8', isNew: true, blurb: 'Fast, concurrent services and APIs' },
  { id: 16, tech: '.NET Core', icon: 'SiDotnet', category: 'Backend', color: '#7B5CFF', isNew: true, blurb: 'Enterprise-grade C# backends' },
  { id: 0, tech: 'Next.js', icon: 'SiNextdotjs', category: 'Frontend' },
  { id: 1, tech: 'React', icon: 'FaReact', category: 'Frontend', color: '#61DAFB' },
  { id: 5, tech: 'TypeScript', icon: 'SiTypescript', category: 'Frontend', color: '#3178C6' },
  { id: 6, tech: 'JavaScript', icon: 'SiJavascript', category: 'Frontend', color: '#F7DF1E' },
  { id: 7, tech: 'CSS3', icon: 'FaCss3Alt', category: 'Frontend', color: '#1572B6' },
  { id: 8, tech: 'Tailwind CSS', icon: 'SiTailwindcss', category: 'Frontend', color: '#06B6D4' },
  { id: 2, tech: 'React Native', icon: 'FaReact', category: 'Mobile', color: '#61DAFB' },
  { id: 12, tech: 'Expo', icon: 'SiExpo', category: 'Mobile' },
  { id: 3, tech: 'Node.js', icon: 'FaNode', category: 'Backend', color: '#5FA04E' },
  { id: 14, tech: 'Express', icon: 'SiExpress', category: 'Backend' },
  { id: 10, tech: 'Python', icon: 'SiPython', category: 'Backend', color: '#3776AB' },
  { id: 13, tech: 'Postgres', icon: 'SiPostgresql', category: 'Data', color: '#4F8BD6' },
  { id: 11, tech: 'MongoDB', icon: 'SiMongodb', category: 'Data', color: '#47A248' },
  { id: 9, tech: 'SQL', icon: 'SiMysql', category: 'Data', color: '#4479A1' },
  { id: 17, tech: 'Redux Toolkit', icon: 'SiRedux', category: 'Frontend', color: '#764ABC' },
  { id: 4, tech: 'Electron.js', icon: 'SiElectron', category: 'Desktop', color: '#47848F' },
];

export const socialLinks = [
  {
    name: 'GitHub',
    url: 'https://github.com/achykez',
    icon: 'FaGithub',
  },
  {
    name: 'LinkedIn',
    url: 'https://linkedin.com/in/achykez',
    icon: 'FaLinkedin',
  },
  {
    name: 'Instagram',
    url: 'https://instagram.com/achykez',
    icon: 'FaInstagram',
  },
  {
    name: 'X',
    url: 'https://x.com/im_chyke',
    icon: 'FaXTwitter',
  },
];


// Products Achike has built. Status wording mirrors each company site
// (VeelNeel group products: "Live on the web", "In development").
// Used as the always-on source for the Projects section; DB projects are appended.
export const featuredProjects: Project[] = [
  {
    _id: 'featured-mednexa',
    title: 'MedNexa',
    role: 'Lead Engineer',
    status: 'Live, in development',
    description:
      'Connects patients with verified doctors, nurses and pharmacists near them, matched by symptoms, in their own language.',
    highlights: [
      'Three-way verification of every professional',
      'Speak or type symptoms in your language',
      'Budget-based choice, no long queues',
    ],
    image: '/projects/mednexa.jpg',
    accent: '#2dd4bf',
    appType: 'web',
    appUrl: 'https://mednexanow.com',
    tags: ['Health', 'Web platform'],
  },
  {
    _id: 'featured-discova',
    title: 'Discova',
    role: 'Lead Engineer',
    status: 'Live, in development',
    description:
      'Discover what is around you by scanning it, and get rewarded for the ads you choose to view. Meet people near you, only when you both say yes.',
    highlights: [
      'Opt-in, nearby but never exact',
      'Rewarded ads you choose to view',
      'Installable app experience',
    ],
    image: '/projects/discova.jpg',
    accent: '#7c5cff',
    appType: 'web',
    appUrl: 'https://discovanow.com',
    tags: ['Discovery', 'Advertising', 'Web app'],
  },
  {
    _id: 'featured-aeteron',
    title: 'Aeteron Robotics',
    role: 'Lead Engineer',
    status: 'Live, in development',
    description:
      'Personal robotics that learn who you are and keep your story with the people you love. A personal space where memories are saved only when you choose.',
    highlights: [
      'Account and sign-in for a personal space',
      'Permissions are opt-in and start off',
      'Companion for everyday life',
    ],
    image: '/projects/aeteron.jpg',
    accent: '#86f5e0',
    appType: 'web',
    appUrl: 'https://aeteronrobotics.com',
    tags: ['Robotics', 'Web app'],
  },
  {
    _id: 'featured-licoleverage',
    title: 'Lico Leverage',
    role: 'Frontend & Mobile Developer',
    status: 'Live, mobile apps coming soon',
    description:
      'An investment platform where everyday Nigerians invest in stocks and fixed-income, trade on a marketplace and manage a secure wallet.',
    highlights: [
      'Stock and fixed-income investment flows',
      'Marketplace trading and secure wallet',
      'iOS and Android apps in the works',
    ],
    image: '/projects/licoleverage.jpg',
    accent: '#fb923c',
    appType: 'web',
    appUrl: 'https://licoleverage.ng',
    comingSoon: ['playstore', 'appstore'],
    tags: ['Fintech', 'Frontend', 'Mobile'],
  },
  {
    _id: 'featured-tranzakt',
    title: 'Tranzakt Finance',
    role: 'Frontend Engineer',
    status: 'Live',
    description:
      'A payments company for bill payments and settlements, with a payment gateway for businesses and a mobile product for personal use. Built the customer-facing frontend.',
    highlights: [
      'Payment gateway, personal and business products',
      'Marketing site, pricing and developer pages',
      'Responsive Next.js frontend with modular CSS',
    ],
    image: '/projects/tranzakt.jpg',
    accent: '#22c55e',
    appType: 'web',
    appUrl: 'https://tranzakt.finance',
    tags: ['Fintech', 'Next.js', 'Modular CSS'],
  },
  {
    _id: 'featured-ibx',
    title: 'Ibx Exchange',
    role: 'Former Lead Frontend Engineer',
    status: 'Live',
    description:
      'A Nigerian platform for peer-to-peer fiat trading, peer-to-peer lending, leverage trading and equity investment in vetted companies.',
    highlights: [
      'Admin platform for P2P fiat and crypto trading',
      'Paystack, Monnify and Tranzakt payment integrations',
      'Live USD/NGN rates, lending and equity investing',
    ],
    image: '/projects/ibx.jpg',
    accent: '#8b5cf6',
    appType: 'web',
    appUrl: 'https://www.ibxp2p.com',
    tags: ['React', 'RTK Query', 'Fintech'],
  },
  {
    _id: 'featured-oneway',
    title: 'Oneway',
    role: 'Former Lead Frontend Engineer',
    status: 'Live',
    description:
      'An AI-powered inventory and self-checkout suite for supermarkets, with branded vendor storefronts and a scan-and-go shopping app.',
    highlights: [
      'In-store purchase flow for customers and vendors',
      'Scan-and-go self-checkout and POS inventory',
      'Next.js, RTK Query and REST APIs',
    ],
    image: '/projects/oneway.jpg',
    accent: '#f97316',
    appType: 'web',
    appUrl: 'https://tryoneway.com',
    tags: ['Next.js', 'RTK Query', 'Retail'],
  },
  {
    _id: 'featured-macbossaura',
    title: 'MacBoss Aura',
    role: 'Developer',
    status: 'Live',
    description:
      'A fragrance house storefront showing curated collections of oils, eau de parfum, aquatic scents and body sprays, delivered nationwide with orders placed by message.',
    highlights: [
      'Four collections: Oil, Alcohol, Aqua and Body Spray',
      'Nationwide delivery from Lagos to Kano, Abuja and Port Harcourt',
      'One-tap ordering over WhatsApp and phone',
    ],
    image: '/projects/macbossaura.jpg',
    accent: '#d4a24c',
    appType: 'web',
    appUrl: 'https://macbossaura.netlify.app',
    tags: ['Fragrance', 'Storefront', 'Web app'],
  },
];

// Projects hidden from the public page without deleting them from the database.
// Remove a title from this list to show it again (e.g. once its domain is renewed).
export const suspendedProjects: string[] = ['Imgos AI'];

export interface Experience {
  company: string;
  role: string;
  period?: string;
  current?: boolean;
  links?: { label: string; url: string }[];
  bullets: string[];
  tags?: string[];
}

// Newest / current first. Sourced from LinkedIn (Dinng intentionally omitted).
export const experience: Experience[] = [
  {
    company: 'Tenece Professional Services',
    role: 'Software Engineer, Frontend',
    period: 'Mar 2021 – Present',
    current: true,
    links: [{ label: 'tenece.com', url: 'https://www.tenece.com' }],
    bullets: [
      'NSIA Supply-Chain: contributed to an in-house React and TypeScript app that monitors raw material distribution, using Redux Toolkit and RTK Query.',
      '9mobile website revamp: part of the team that rebuilt the E-shop, CMS and main website with Next.js, React Query and TypeScript.',
      'LuxFrica: maintained a 3D shopping mall web app built with Unity and React.',
      'Mentor at Codeville Academy, guiding interns on the frontend web development path.',
    ],
    tags: ['React', 'Next.js', 'TypeScript', 'RTK Query', 'React Query'],
  },
  {
    company: 'VeelNeel TechCodes',
    role: 'Lead Engineer',
    current: true,
    links: [{ label: 'veelneeltechcodes.com', url: 'https://veelneeltechcodes.com' }],
    bullets: [
      'Leading engineering across MedNexa, Discova and Aeteron Robotics.',
      'Frontend and mobile developer for Lico Leverage, with iOS and Android apps coming soon.',
    ],
    tags: ['Next.js', 'Go', '.NET Core', 'React Native'],
  },
  {
    company: 'IBX Team',
    role: 'Former Lead Frontend Engineer',
    period: 'Mar 2024 – Dec 2025',
    links: [
      { label: 'ibxp2p.com', url: 'https://www.ibxp2p.com' },
      { label: 'tryoneway.com', url: 'https://tryoneway.com' },
    ],
    bullets: [
      'IBX Admin: built and maintained the administration platform for a P2P fiat and crypto trading product, using React and RTK Query.',
      'Oneway: built the in-store purchase experience across customer and vendor apps with Next.js, RTK Query and REST APIs.',
      'Integrated Paystack, Monnify and the Tranzakt Payment Platform into web payment workflows.',
    ],
    tags: ['React', 'Next.js', 'RTK Query', 'Paystack', 'Monnify'],
  },
  {
    company: 'HOLON Labs',
    role: 'Mobile Engineer',
    period: 'Jan 2024 – Jan 2025',
    bullets: [
      'Delivered 4 production React Native and Expo apps for iOS and Android: Facecraft, Palm Reader, AI Zodiac and an IQ assessment platform.',
      'Built onboarding, user journeys, state management and REST API integrations through to result screens.',
    ],
    tags: ['React Native', 'Expo', 'TypeScript', 'REST APIs'],
  },
  {
    company: 'Lico Leverage',
    role: 'Frontend & Mobile Developer',
    links: [{ label: 'licoleverage.ng', url: 'https://licoleverage.ng' }],
    bullets: ['Investment platform frontend, with iOS and Android apps coming soon.'],
    tags: ['Fintech', 'Frontend', 'Mobile'],
  },
  {
    company: 'Tranzakt Finance',
    role: 'Frontend Engineer',
    links: [{ label: 'tranzakt.finance', url: 'https://tranzakt.finance' }],
    bullets: ['Built the customer-facing frontend for a payments company with Next.js and modular CSS.'],
    tags: ['Next.js', 'Modular CSS'],
  },
  {
    company: 'Genesys / Tenece Professional Services',
    role: 'Development Intern',
    bullets: [
      'Trained in HTML, CSS, JavaScript and TypeScript on real projects, and studied production codebases including Learnable, NSIA Supply Chain CRM and Partzshop.',
      'Mentored and supported new interns on frontend work, code reviews and project guidance.',
    ],
    tags: ['JavaScript', 'TypeScript'],
  },
];
