/**
 * Single source of truth for both universes (Superhero / Sci-fi and Classic Cartoons).
 * Client names are strictly hidden: only anonymized sector labels exist in this file.
 */
export const SHOW_CLIENT_NAMES = false;

export interface ValuePillar {
  id: string;
  title: string;
  description: string;
  heroCode: string;
  cartoonSfx: string;
  cartoonAccent: string;
}

export interface SkillGroup {
  id: string;
  category: string;
  powerLevel: number; // 0-100 visual meter
  items: string[];
}

export interface ExperienceItem {
  id: string;
  role: string;
  employer: string;
  clientLabel: string; // Anonymized only
  period: string;
  summary: string;
  stack: string[];
  // Hero theme metadata
  chapterNumber: string;
  missionTitle: string;
  badge: string;
  // Cartoon theme metadata
  episodeNumber: string;
  episodeTitle: string;
  episodePlot: string;
}

export interface CertificationItem {
  title: string;
  issuer: string;
  date: string;
}

export interface EducationItem {
  degree: string;
  institution: string;
  period: string;
}

export const PROFILE = {
  monogram: 'AK',
  name: 'Atul Kumar Kushwaha',
  headline: 'Technical Architect | Solution Architect | AI Generalist',
  location: 'Kanpur, India',
  email: 'atul.2logr@gmail.com',
  linkedin: 'https://linkedin.com/in/atulkkushwaha',
  github: 'https://github.com/atulkkushwaha',
  resumeUrl: '/resume.pdf',
  yearsHeadline: '14+ years of saving legacy systems',
  executiveProfile:
    'Technical Lead and enterprise application modernization professional with 14+ years of experience across solution delivery, full-stack engineering, technical leadership and legacy modernization. Strong in Java, Spring Boot, Angular, Node.js, REST APIs, Micro-Frontend architecture, Module Federation, CI/CD automation and cloud-oriented delivery. Has led cross-functional teams in Banking, Healthcare, Telecom and Automotive.',
  passions:
    'Superhero movies (my sci-fi love) and classic slapstick cartoons in the cat-and-mouse chase tradition.',
};

export const HIGHLIGHTS: string[] = [
  '14+ years of experience',
  'Monolith-to-Micro-Frontend migrations',
  'Frontend architecture + Spring Boot APIs + CI/CD + cloud modernization',
  'Cross-functional team leadership',
  'Banking, Healthcare, Telecom and Automotive domains',
  'Hands-on engineering balanced with delivery ownership',
];

export const VALUE_PILLARS: ValuePillar[] = [
  {
    id: 'modernization',
    title: 'Application Modernization',
    description: 'Legacy and monolithic apps to modular and Micro-Frontend architectures',
    heroCode: 'PWR-01',
    cartoonSfx: 'ZAP!',
    cartoonAccent: '#FFD23F',
  },
  {
    id: 'solution-delivery',
    title: 'Solution Delivery',
    description: 'Frontend, backend, API, integration and delivery ownership across enterprise programs',
    heroCode: 'PWR-02',
    cartoonSfx: 'BOOM!',
    cartoonAccent: '#FF595E',
  },
  {
    id: 'technical-leadership',
    title: 'Technical Leadership',
    description: 'Coordinating Java, DevOps, database, mobile and frontend teams',
    heroCode: 'PWR-03',
    cartoonSfx: 'POW!',
    cartoonAccent: '#1982C4',
  },
  {
    id: 'architecture-tech',
    title: 'Architecture Technologies',
    description: 'Angular, Module Federation, Java, Spring Boot, Node.js, REST APIs, modular design',
    heroCode: 'PWR-04',
    cartoonSfx: 'WHAM!',
    cartoonAccent: '#2EC4B6',
  },
  {
    id: 'devops-cloud',
    title: 'DevOps & Cloud',
    description: 'GitLab CI/CD, Jenkins, Docker, GitHub Actions, Google Cloud, AWS',
    heroCode: 'PWR-05',
    cartoonSfx: 'ZOOM!',
    cartoonAccent: '#FFD23F',
  },
  {
    id: 'ai-engineering',
    title: 'AI-Assisted Engineering',
    description: 'GitHub Copilot, IBM Consulting Advantage, Claude Code, Codex',
    heroCode: 'PWR-06',
    cartoonSfx: 'DING!',
    cartoonAccent: '#FF595E',
  },
];

export const SKILL_GROUPS: SkillGroup[] = [
  {
    id: 'arch-mod',
    category: 'Architecture & Modernization',
    powerLevel: 96,
    items: [
      'Enterprise Application Modernization',
      'Micro Frontends',
      'Module Federation',
      'Modular Migration',
      'REST API Design',
    ],
  },
  {
    id: 'ai-eng',
    category: 'AI-Assisted Engineering',
    powerLevel: 90,
    items: ['GitHub Copilot', 'IBM Consulting Advantage', 'Claude Code', 'Codex'],
  },
  {
    id: 'backend',
    category: 'Backend & Integration',
    powerLevel: 94,
    items: ['Java', 'J2EE', 'Spring Boot', 'Node.js', 'Express.js', 'REST APIs'],
  },
  {
    id: 'frontend',
    category: 'Frontend',
    powerLevel: 95,
    items: ['Angular', 'AngularJS', 'TypeScript', 'JavaScript', 'React.js', 'HTML5', 'CSS3', 'AG Grid'],
  },
  {
    id: 'devops-cloud',
    category: 'DevOps & Cloud',
    powerLevel: 88,
    items: ['GitLab CI/CD', 'Jenkins', 'Docker', 'GitHub Actions', 'Google Cloud', 'AWS'],
  },
  {
    id: 'data-platforms',
    category: 'Data & Platforms',
    powerLevel: 86,
    items: ['MySQL', 'MongoDB', 'DB2', 'Sybase ASE', 'SQL', 'Stored Procedures', 'IBM MobileFirst Platform'],
  },
];

export const EXPERIENCE: ExperienceItem[] = [
  {
    id: 'exp-1',
    role: 'Senior Consultant (Freelancing)',
    employer: 'Quansys AI',
    clientLabel: 'Voice-assisted agents using AI',
    period: 'Oct 2025 – Jun 2026',
    summary:
      'Designed reusable components, libraries and boilerplates across Java, Angular, Node.js and JavaScript stacks; applied GitHub Copilot in development workflows.',
    stack: ['Java', 'Angular', 'Node.js', 'JavaScript', 'GitHub Copilot', 'AI Voice Agents'],
    chapterNumber: 'CH. 09',
    missionTitle: 'Operation Voice Sentinel',
    badge: 'AI & Accelerators',
    episodeNumber: 'EP. 09',
    episodeTitle: 'The Talking Blueprint',
    episodePlot: 'Pip wires up reusable boilerplates and AI voice agents while outsmarting boilerplate chaos.',
  },
  {
    id: 'exp-2',
    role: 'Technical Lead / Senior Full Stack Engineer',
    employer: 'IBM India',
    clientLabel: 'Internal engagement',
    period: 'Apr 2025 – Aug 2025',
    summary: 'Reusable components, engineering standardization and development accelerators.',
    stack: ['Angular', 'Java', 'Spring Boot', 'Design Systems', 'Accelerators'],
    chapterNumber: 'CH. 08',
    missionTitle: 'Protocol Standardizer',
    badge: 'Engineering Standards',
    episodeNumber: 'EP. 08',
    episodeTitle: 'The Accelerator Express',
    episodePlot: 'One shiny toolkit to stop duplicated code from multiplying like cartoon rabbits.',
  },
  {
    id: 'exp-3',
    role: 'Technical Lead',
    employer: 'IBM India',
    clientLabel: 'Automotive client (vehicle registrations platform)',
    period: 'Apr 2023 – Mar 2025',
    summary:
      'Led modernization of a legacy Angular + Spring Boot application; evolved the frontend from monolith toward Micro-Frontends; Angular upgrades; Spring Boot APIs; Angular Material and AG Grid.',
    stack: ['Angular', 'Micro-Frontends', 'Spring Boot', 'Angular Material', 'AG Grid'],
    chapterNumber: 'CH. 07',
    missionTitle: 'Turbocharged Monolith Rescue',
    badge: 'Automotive',
    episodeNumber: 'EP. 07',
    episodeTitle: 'The Monolith That Wouldn’t Quit',
    episodePlot: 'Our hero splits a giant rumbling registration monolith into zippy Micro-Frontend racecars.',
  },
  {
    id: 'exp-4',
    role: 'Technical Lead',
    employer: 'IBM India',
    clientLabel: 'Healthcare client',
    period: 'Jan 2022 – Mar 2023',
    summary:
      'Led migration of a monolith to a Micro-Frontend architecture using Angular 14 and Module Federation; designed Spring Boot APIs for the migrated frontend.',
    stack: ['Angular 14', 'Module Federation', 'Micro-Frontends', 'Spring Boot', 'REST APIs'],
    chapterNumber: 'CH. 06',
    missionTitle: 'Project Federation',
    badge: 'Healthcare',
    episodeNumber: 'EP. 06',
    episodeTitle: 'Divide, Federate, Celebrate!',
    episodePlot: 'With Module Federation scissors, Pip slices a towering monolith into tidy, independent remotes.',
  },
  {
    id: 'exp-5',
    role: 'Project Lead',
    employer: 'Wipro',
    clientLabel: 'Healthcare/Financial services client',
    period: 'Jan 2021 – Jan 2022',
    summary:
      'Led a cross-functional team (DevOps, Java, Database); migrated a legacy on-premises Java application to the cloud; CI/CD with GitLab, Jenkins, Maven and Google Cloud.',
    stack: ['Java', 'Google Cloud', 'GitLab CI/CD', 'Jenkins', 'Maven', 'Databases'],
    chapterNumber: 'CH. 05',
    missionTitle: 'Cloud Ascension',
    badge: 'Healthcare / FinServ',
    episodeNumber: 'EP. 05',
    episodeTitle: 'Up, Up, and Into the Cloud!',
    episodePlot: 'Launching a stubborn on-prem Java giant straight into Google Cloud via automated CI/CD.',
  },
  {
    id: 'exp-6',
    role: 'Technical Project Manager',
    employer: 'Wipro',
    clientLabel: 'Public-sector bank client',
    period: 'Feb 2019 – Jan 2021',
    summary:
      'Led a team of 9 on mobile app development, support and 24×7 operations; received a First Time Managers recognition (top 1% award).',
    stack: ['Mobile Apps', '24×7 Operations', 'Team Leadership (9)', 'Delivery Management'],
    chapterNumber: 'CH. 04',
    missionTitle: 'The 24×7 Vault Watch',
    badge: 'Banking · Top 1% Award',
    episodeNumber: 'EP. 04',
    episodeTitle: 'Nine Engineers and the Non-Stop Clock',
    episodePlot: 'Keeping a banking mobile app humming 24×7—and snagging a Top 1% shiny gold trophy!',
  },
  {
    id: 'exp-7',
    role: 'Technical Lead',
    employer: 'Wipro',
    clientLabel: 'Government client',
    period: 'Apr 2017 – Feb 2019',
    summary:
      'Delivered Android and iOS apps using IBM MobileFirst; Spring Boot services and MobileFirst adapters; requirements-to-delivery ownership.',
    stack: ['IBM MobileFirst', 'Android', 'iOS', 'Spring Boot', 'Adapters'],
    chapterNumber: 'CH. 03',
    missionTitle: 'Dual-Platform Dispatch',
    badge: 'Government',
    episodeNumber: 'EP. 03',
    episodeTitle: 'Two Phones, One Smooth Adapter',
    episodePlot: 'Shipping Android and iOS apps from first sketch to final launch without dropping a single pixel.',
  },
  {
    id: 'exp-8',
    role: 'Hybrid Mobile Developer',
    employer: 'IBM India',
    clientLabel: 'Banking and Telecom clients (Asia & Africa)',
    period: 'May 2014 – Apr 2017',
    summary:
      'Enterprise mobility across Banking and Telecom clients in Asia and Africa; IBM MobileFirst, AngularJS, Ionic, Java.',
    stack: ['IBM MobileFirst', 'AngularJS', 'Ionic', 'Java', 'Enterprise Mobility'],
    chapterNumber: 'CH. 02',
    missionTitle: 'Cross-Continental Mobility',
    badge: 'Banking & Telecom',
    episodeNumber: 'EP. 02',
    episodeTitle: 'Around Two Continents in Hybrid Code',
    episodePlot: 'Zipping across Banking and Telecom apps in Asia and Africa with Ionic and AngularJS.',
  },
  {
    id: 'exp-9',
    role: 'Application Developer, Java/J2EE',
    employer: 'IBM India',
    clientLabel: 'Telecom client (Europe)',
    period: 'Jul 2011 – Apr 2014',
    summary:
      'Java/J2EE development and support, SQL, stored procedures; grew from module support to end-to-end application ownership.',
    stack: ['Java', 'J2EE', 'SQL', 'Stored Procedures'],
    chapterNumber: 'CH. 01',
    missionTitle: 'The Origin Spark',
    badge: 'Telecom · Europe',
    episodeNumber: 'EP. 01',
    episodeTitle: 'The First Stored Procedure',
    episodePlot: 'Where it all began: taming tricky SQL queries and leveling up to full application ownership.',
  },
];

export const CERTIFICATIONS: CertificationItem[] = [
  { title: 'Docker Essentials: A Developer Introduction', issuer: 'IBM', date: 'May 2022' },
  { title: 'IBM Garage Essentials', issuer: 'IBM', date: 'May 2022' },
  { title: 'Enterprise Design Thinking Practitioner', issuer: 'IBM', date: 'Certified' },
  { title: 'Wipro Certified Frontline Manager, Honor & Recognition', issuer: 'Wipro', date: 'Jun 2021' },
  { title: 'Certified Lean Practitioner', issuer: 'Wipro', date: 'Apr 2020' },
  { title: 'Service Excellence Award, Telecom account', issuer: 'IBM India', date: 'Oct 2013' },
  { title: 'MHRD Scholarship', issuer: 'Government of India', date: '2009–2011' },
];

export const EDUCATION: EducationItem[] = [
  {
    degree: 'M.Tech Petroleum Engineering',
    institution: 'Indian School of Mines Dhanbad (now IIT Dhanbad)',
    period: '2009–2011',
  },
  {
    degree: 'B.Tech Chemical Engineering',
    institution: 'UPTU',
    period: '2005–2009',
  },
];

export const FLAGSHIP_ARCHITECTURE = {
  title: 'Micro-Frontend Modernization Blueprint',
  subtitle: 'Angular + Module Federation Shell, Independent Remotes, Spring Boot API Layer & CI/CD Pipeline',
  nodes: [
    {
      id: 'shell',
      label: 'Angular Host Shell',
      detail: 'Shared auth, navigation, design system tokens, and runtime Module Federation router.',
    },
    {
      id: 'remotes',
      label: 'Independent Remotes',
      detail: 'Domain-owned Angular micro-apps (e.g., Portal, Workflows, Analytics) built and deployed independently.',
    },
    {
      id: 'api',
      label: 'Spring Boot API Layer',
      detail: 'Resilient RESTful microservices, API gateway routing, validation, and legacy database adapters.',
    },
    {
      id: 'cicd',
      label: 'Automated CI/CD & Cloud',
      detail: 'GitLab CI / Jenkins / Docker pipelines shipping zero-downtime artifacts to Google Cloud or AWS.',
    },
  ],
};

export const ROUTE_META = {
  gate: {
    title: 'Atul Kumar Kushwaha — Pick Your Universe',
    description:
      'One engineer. Two ways to meet me. Explore Atul Kumar Kushwaha’s 14+ year Technical & Solution Architecture portfolio in Superhero/Sci-fi or Classic Cartoons mode.',
    themeColor: '#060B18',
    ogImage: '/og-gate.svg',
  },
  hero: {
    title: 'Atul Kumar Kushwaha — Superhero / Sci-Fi Portfolio',
    description:
      '14+ years of saving legacy systems. Explore Atul Kumar Kushwaha’s career as a cinematic superhero franchise: Micro-Frontends, Spring Boot, Cloud & AI.',
    themeColor: '#060B18',
    ogImage: '/og-hero.svg',
  },
  cartoons: {
    title: 'Atul Kumar Kushwaha — Classic Cartoons Portfolio',
    description:
      'A slapstick chase through 14+ years of engineering! Explore Atul Kumar Kushwaha’s Technical Architecture portfolio as a classic cartoon series.',
    themeColor: '#FFD23F',
    ogImage: '/og-cartoons.svg',
  },
} as const;
