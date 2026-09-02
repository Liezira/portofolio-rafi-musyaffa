// Single source of truth for portfolio content.
// Sourced directly from Rafi Musyaffa Ahmad's CV — edit here, not in components.

export const profile = {
  name: 'Rafi Musyaffa Ahmad',
  initials: 'RA',
  roles: ['Software Engineer', 'QA Engineer', 'Data Analyst', 'Root-Cause Analyst', 'Test Architect'],
  location: 'South Tangerang, Indonesia',
  email: 'ahmadrafimusyaffa@gmail.com',
  phone: '0858 1323 7111',
  linkedin: 'https://linkedin.com/in/rafi-musyaffa-ahmad',
  github: 'https://github.com/Liezira',
  summary:
    "I spend my days architecting robust systems and trying to break things on purpose. My background sits at the intersection of software engineering, QA, and data analysis — building scalable multi-tenant platforms, tracing bugs to their root cause, and designing validation rules that catch bad data before it reaches a report.",
  thesis: "I build systems that scale, and find what breaks before your users do.",
};

export const stats = [
  { value: 30, suffix: '%', label: 'Drop in customer complaints', detail: 'via structured root-cause tracking' },
  { value: 50, suffix: '%', label: 'Faster daily operations', detail: 'after automating manual data entry' },
  { value: 60, suffix: '%', label: 'Fewer stock-out incidents', detail: 'from a real-time alert system' },
  { value: 30, suffix: '+', label: 'Edge cases under test', detail: 'in a costing engine test suite' },
];

export type ExperienceItem = {
  id: string;
  role: string;
  org: string;
  period: string;
  location?: string;
  summary: string;
  points: string[];
  stack: string[];
};

export const experience: ExperienceItem[] = [
  {
    id: 'software-engineer',
    role: 'Software Engineer',
    org: 'Independent / Freelance',
    period: '2023 — Present',
    summary:
      'Engineered scalable web applications and management systems from scratch, focusing on multi-tenant architecture, digital archiving, and interactive simulations.',
    points: [
      'Developed Barventis, a multi-tenant ERP & POS platform for F&B businesses, featuring role-based access, real-time stock deduction, and automated PDF/Excel reporting.',
      'Built ZiDu, a multi-tenant school management platform (4 role tiers) covering online exams, attendance, grading, and a statistics-backed A/B testing dashboard for teachers.',
      'Created Ruang Simulasi, a UTBK exam-simulation platform split across 3 coordinated apps — a proctored exam room with anti-cheat detection, a credits/token purchase system, and an admin question-bank console.',
    ],
    stack: ['React', 'TypeScript', 'PostgreSQL', 'Node.js', 'Vitest'],
  },
  {
    id: 'guci-emas',
    role: 'Data Analyst',
    org: 'PT Guci Emas Pratama',
    period: '2023 — Present',
    summary:
      'Turning scattered operational data into decisions — from complaint tickets to inventory counts.',
    points: [
      'Traced customer complaints to their root cause and built a structured tracking system, cutting complaint rates by 30%.',
      'Replaced an error-prone manual data-entry workflow with Excel macros, removing a recurring source of defects and lifting daily efficiency by 50%.',
      'Built interactive dashboards and monthly reports that management now uses as quality checkpoints, cutting reporting time by 30%.',
      'Designed a real-time inventory monitoring system with threshold alerts, catching discrepancies early and reducing them by 20%.',
    ],
    stack: ['Excel Macros', 'SQL', 'Python', 'Dashboards'],
  },
  {
    id: 'koperasi',
    role: 'Inventory Management Staff',
    org: 'Koperasi Siswa SMAN 9 Tangerang Selatan',
    period: '2022 — 2023',
    summary: 'End-to-end inventory tracking for a student cooperative, built from scratch.',
    points: [
      'Built a custom AppSheet system for end-to-end inventory tracking, improving daily revenue-monitoring accuracy by 20%.',
      'Implemented an automated real-time alert system for early discrepancy detection, reducing stock-out incidents by 60%.',
    ],
    stack: ['AppSheet', 'Inventory Systems', 'Automation'],
  },
];

export type ProjectModule = {
  id: string;
  tag: string;
  title: string;
  problem: string;
  solution: string;
  impact: string;
  stack: string[];
};

export const featuredProject = {
  name: 'Barventis',
  tagline: 'Multi-tenant ERP & POS platform for F&B businesses',
  description:
    "An independent project built to production quality — role-based multi-tenant access, real-time POS stock deduction, and automated PDF/Excel reporting, currently serving real users. Three pieces of the QA work behind it stand out.",
  stack: ['React', 'Supabase / PostgreSQL', 'Vitest'],
  modules: [
    {
      id: 'validation',
      tag: 'Data validation',
      title: 'A validation-rules engine with graded severity',
      problem:
        'Multi-tenant data is easy to corrupt quietly — a menu item pointing at the wrong branch, or a recipe missing an ingredient, would surface as a wrong number weeks later in a report.',
      solution:
        'Designed a suite of structured checks — tenant/branch mismatch, menu-recipe mapping, incomplete-recipe detection — each with a graded severity level so the right issues get attention first.',
      impact: 'Data-integrity issues get caught before they ever reach a production report.',
      stack: ['PostgreSQL', 'Supabase RLS', 'Validation rules'],
    },
    {
      id: 'testing',
      tag: 'Automated testing',
      title: 'A 30+ edge-case suite for the costing engine',
      problem:
        'Unit conversion and costing math looks simple until it meets legacy data formats, partial quantities, and mixed units in the same table.',
      solution:
        'Authored an automated Vitest suite covering dimensional consistency, legacy vs. structured data formats, and partial-quantity conversions — the cases that break silently, not loudly.',
      impact: 'Regressions in the costing engine get caught in CI, not in a customer\'s invoice.',
      stack: ['Vitest', 'Unit testing', 'Edge-case design'],
    },
    {
      id: 'debugging',
      tag: 'Root-cause fix',
      title: 'One shared utility instead of five diverging calculations',
      problem:
        'A costing bug kept resurfacing in different places. The actual cause: pack-price and base-unit price were being conflated at several separate call sites.',
      solution:
        'Traced the bug to that root conflation, then centralized the logic into a single shared utility instead of patching each call site separately.',
      impact: 'One correct calculation, used everywhere — instead of five that could quietly drift apart.',
      stack: ['Debugging', 'Refactoring', 'TypeScript'],
    },
  ] as ProjectModule[],
};

export type OtherProject = {
  id: string;
  name: string;
  tagline: string;
  description: string;
  highlights: string[];
  stack: string[];
  role: string;
};

export const otherProjects: OtherProject[] = [
  {
    id: 'zidu',
    name: 'ZiDu',
    tagline: 'Multi-tenant school management platform',
    description:
      'A role-based SaaS platform for Indonesian schools (SMP/SMA/SMK/MA) — online exams, attendance, grading, and report cards, all sharing one Supabase-backed data model across four permission tiers.',
    highlights: [
      'Proctored exam room with a question bank supporting bulk CSV import and per-question score weighting',
      'A/B testing dashboard where teachers compare two teaching approaches with a built-in Welch\u2019s t-test for statistical significance',
      'Cache-first auth layer with background refresh, so role-based dashboards load instantly instead of flashing a loading screen',
      'Super-admin console for managing schools and subscriptions across the whole platform',
    ],
    stack: ['React', 'Supabase / PostgreSQL', 'Realtime', 'Tailwind CSS'],
    role: 'Solo full-stack build',
  },
  {
    id: 'ruang-simulasi',
    name: 'Ruang Simulasi',
    tagline: 'UTBK exam-simulation platform, 3 coordinated apps',
    description:
      'A practice-exam platform for Indonesia\u2019s UTBK university entrance test, split into three apps sharing one Firebase backend: a landing/auth/credits app, a dedicated exam-room app, and an admin console for the question bank.',
    highlights: [
      'Timed, fullscreen exam room with LaTeX-rendered math questions and a resumable per-subtest countdown',
      'Graded anti-cheat system — tab-switching, lost focus, and exiting fullscreen accumulate a violation score instead of triggering an instant fail',
      'Firestore-transaction credit system: buying a package mints one-time exam tokens, atomically deducted per attempt',
      'Admin question-bank editor with rich text, image upload, and bulk import from Excel',
    ],
    stack: ['React', 'Firebase / Firestore', 'KaTeX', 'Vite'],
    role: 'Solo full-stack build',
  },
];

export type SkillGroup = {
  id: string;
  label: string;
  items: { name: string; detail: string }[];
};

export const skills: SkillGroup[] = [
  {
    id: 'engineering',
    label: 'Software Engineering',
    items: [
      { name: 'Full-Stack Development', detail: 'End-to-end web architectures' },
      { name: 'System Architecture', detail: 'Multi-tenant & Role-based systems' },
      { name: 'API Design', detail: 'RESTful endpoints & integrations' },
      { name: 'Database Design', detail: 'Relational schemas & NoSQL structures' },
    ],
  },
  {
    id: 'qa',
    label: 'QA & Testing',
    items: [
      { name: 'Unit Testing (Vitest)', detail: '30+ edge cases on a costing engine' },
      { name: 'Test Case Design', detail: 'Structured, severity-graded scenarios' },
      { name: 'Data Validation Rules', detail: 'Tenant, branch & recipe integrity checks' },
      { name: 'Root Cause Analysis', detail: 'Traced complaint rates down by 30%' },
    ],
  },
  {
    id: 'stack',
    label: 'Languages & Frameworks',
    items: [
      { name: 'TypeScript / JavaScript', detail: 'Core application logic' },
      { name: 'React & Tailwind CSS', detail: 'Responsive, modern frontends' },
      { name: 'Node.js', detail: 'Server-side logic & APIs' },
      { name: 'Python', detail: 'Data analysis & automation scripts' },
      { name: 'SQL', detail: 'Querying & validating relational data' },
    ],
  },
  {
    id: 'tools',
    label: 'Tools & Platforms',
    items: [
      { name: 'Git & CI/CD', detail: 'Version control and automated pipelines' },
      { name: 'Supabase / PostgreSQL', detail: 'Multi-tenant relational data' },
      { name: 'Docker', detail: 'Containerized environments' },
      { name: 'Firebase', detail: 'Real-time document stores' },
    ],
  },
];

export const education = {
  degree: 'Bachelor of Informatics Engineering',
  school: 'Pamulang University',
  period: '2023 — Present',
};

export const sections = [
  { id: 'hero', label: 'Intro' },
  { id: 'about', label: 'About' },
  { id: 'experience', label: 'Experience' },
  { id: 'projects', label: 'Projects' },
  { id: 'skills', label: 'Skills' },
  { id: 'contact', label: 'Contact' },
] as const;
