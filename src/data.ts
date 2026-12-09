// Skills and Social Links Data for Portfolio (TypeScript)
import type { Project } from './types/project';

export type SkillCategory = 'Frontend' | 'Backend' | 'Mobile' | 'Data' | 'Desktop';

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
];


// Products Achike has built. Status wording mirrors each company site
// (VeelNeel group products: "Live on the web", "In development").
// Used as the always-on source for the Projects section; DB projects are appended.
export const featuredProjects: Project[] = [
  {
    _id: 'featured-mednexa',
    title: 'MedNexa',
    role: 'Lead Engineer',
    status: 'Live · In development',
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
    status: 'Live · In development',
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
    status: 'Live · In development',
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
    status: 'Live · Mobile apps coming soon',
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
];

// Projects hidden from the public page without deleting them from the database.
// Remove a title from this list to show it again (e.g. once its domain is renewed).
export const suspendedProjects: string[] = ['Imgos AI'];
