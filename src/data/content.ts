// All site copy lives here. Replace every [PLACEHOLDER] before going live.

export const profile = {
  name: 'Fachri Ahmad',
  role: 'Data Analyst & Full-Stack Developer',
  headline:
    'Data Analyst & Full-Stack Developer at BRI. I analyse banking data and build the web apps that put it to work.',
  location: 'Jakarta, Indonesia',
  hometown: 'Padang Panjang, West Sumatra',
  badges: ['Data Analyst @ BRI', 'Full-Stack Developer', '2× P2MW Awardee'],
  photo: {
    src: '/images/portrait-720.webp',
    srcSet: '/images/portrait-480.webp 480w, /images/portrait-720.webp 720w',
    width: 720,
    height: 900,
    alt: 'Black-and-white portrait of Fachri Ahmad looking at the camera',
  },
  links: {
    github: 'https://github.com/Fachr1Ahmad',
    linkedin: 'https://www.linkedin.com/in/fachriahmad',
    email: 'fachriahmad1401@gmail.com',
    cv: '/cv/fachri-ahmad-cv.pdf',
  },
} as const

export const stats = [
  { value: '5.8M', label: 'rows in a single dataset, processed in R' },
  { value: '18', label: 'regional offices in my daily reporting' },
  { value: '100+', label: 'daily performance reports delivered' },
  { value: '2×', label: 'national P2MW grants, Rp31M in total' },
] as const

export const about = {
  photo: {
    src: '/images/about-438.webp',
    width: 438,
    height: 548,
    alt: 'Fachri Ahmad with Sambal Salero Minang products at an entrepreneurship mentoring event in Bandar Lampung, 2024',
  },
  // Lead each paragraph with its keyword: readers scan the left edge first.
  bio: [
    'Banking data is my day job. At BRI I turn data from 18 regional offices into daily performance reports and dashboards, using SQL Server, R, Python and Excel automation.',
    'Full-stack web apps are the other half. I build with Laravel, React and TypeScript — school websites, CMSs and point-of-sale systems — usually solo, from requirements to deployment.',
    'Informatics graduate from ITERA, originally from Padang Panjang, now based in Jakarta. Currently learning Rust.',
  ],
  facts: [
    { label: 'Based in', value: 'Jakarta' },
    { label: 'From', value: 'Padang Panjang, West Sumatra' },
    { label: 'Education', value: 'B.Sc. Informatics, ITERA (2020–2025)' },
    { label: 'Focus', value: 'Data analytics · Web development' },
  ],
} as const

export type City = 'Padang Panjang' | 'Lampung' | 'Jakarta'

export const journey = {
  hook: 'My route into banking data went through a jar of sambal.',
  chapters: [
    {
      title: 'From Padang Panjang',
      years: 'Before 2020',
      city: 'Padang Panjang',
      story:
        'I grew up in Padang Panjang, a small highland town in West Sumatra. In Minang culture, young people are expected to merantau: leave home to learn and earn their own way.',
      lesson: 'Leaving home is part of growing up, not the end of belonging somewhere.',
    },
    {
      title: 'Merantau to ITERA',
      years: '2020 – 2025',
      city: 'Lampung',
      story:
        'In 2020 I moved to Lampung to study Informatics at Institut Teknologi Sumatera. My first real software work came in 2023, building the interface of a planning-analysis app during an internship at Bappeda Padang Panjang.',
      lesson: 'Code starts to matter once someone outside the classroom depends on it.',
    },
    {
      title: 'Learning business',
      years: '2021 – 2024',
      city: 'Lampung',
      story:
        'I led the entrepreneurship department of Ikatan Keluarga Minang ITERA, running bazaars and merchandise sales. In 2023 I started Sambal Salero Minang, my own sambal business, and it earned two national P2MW grants.',
      lesson: 'In a business, numbers are decisions, not decoration.',
    },
    {
      title: 'Meeting real data',
      years: '2025 – 2026',
      city: 'Jakarta',
      story:
        'In December 2025 I joined BRI Micro Sales Management as a Data Analyst Intern, consolidating data from 18 regional offices with VBA, Python and SQL Server. I stayed on as an Assistant Analyst, producing the daily performance report for those same offices.',
      lesson: 'Real data is messy. Make it trustworthy before you make it pretty.',
    },
    {
      title: 'A new chapter: IT Specialist at BRI',
      years: '2027',
      city: 'Jakarta',
      story:
        "In 2027 I join BRI's IT Data Management & Analytics team in the Enterprise Data Management & Analytics Group. [WHAT YOU WILL WORK ON — one sentence].",
      lesson: 'Reports are only as good as the systems underneath them.',
    },
    {
      title: "What's next",
      years: 'Now',
      city: 'Jakarta',
      story:
        "Outside work I'm learning Rust, starting by building a web app on a Rust port of the Laravel framework I already know.",
      lesson: 'Staying a beginner at something keeps me curious.',
    },
  ] satisfies { title: string; years: string; city: City; story: string; lesson: string }[],
}

export type Category = 'Data' | 'Web'

export type Project = {
  slug: string
  title: string
  category: Category
  year: string
  role: string
  /** One sentence: problem → result. */
  summary: string
  tags: string[]
  /** Screenshot; projects without one get a typographic cover word instead. */
  image?: { name: string; alt: string }
  cover?: string
  note?: string
  links: { demo?: string; repo?: string }
  caseStudy: { problem: string; data: string; process: string; insight: string; impact: string }
}

export const projects: Project[] = [
  {
    slug: 'qris-merchant-dashboard',
    title: 'QRIS Merchant Performance Dashboard',
    category: 'Data',
    year: '[YEAR]',
    role: '[ROLE]',
    summary: 'Tracking QRIS merchant performance took [MANUAL STEPS] → one dashboard that [RESULT].',
    tags: ['[TOOL]', '[TOOL]'],
    cover: 'QRIS',
    note: 'Anonymised version: no real merchant or customer data is shown.',
    links: {},
    caseStudy: {
      problem: '[WHAT WAS HARD TO SEE OR SLOW TO REPORT BEFORE THE DASHBOARD]',
      data: '[SOURCES, SIZE AND GRAIN OF THE DATA — anonymised]',
      process: '[HOW YOU CLEANED, MODELLED AND VISUALISED IT]',
      insight: '[ONE THING THE DATA REVEALED]',
      impact: '[WHO USES IT AND WHAT CHANGED]',
    },
  },
  {
    slug: 'loan-billing-workflow',
    title: 'Loan Billing Workflow',
    category: 'Data',
    year: '[YEAR]',
    role: '[ROLE]',
    summary: 'Loan billing data had to be [PROBLEM] → a repeatable workflow that [RESULT].',
    tags: ['[TOOL]', '[TOOL]'],
    cover: 'Billing',
    links: {},
    caseStudy: {
      problem: '[WHAT THE BILLING PROCESS LOOKED LIKE BEFORE]',
      data: '[SOURCES AND SIZE OF THE DATA]',
      process: '[THE STEPS YOU AUTOMATED OR STANDARDISED]',
      insight: '[ONE THING YOU LEARNED]',
      impact: '[TIME SAVED / ERRORS REDUCED / WHO BENEFITS]',
    },
  },
  {
    slug: 'pos-diniyyah-puteri',
    title: 'POS System — Diniyyah Puteri',
    category: 'Web',
    year: '2025',
    role: 'Solo developer · Undergraduate thesis',
    summary:
      'Manual transaction records delayed financial reports by up to three days → a web point-of-sale that scored 88/100 on the System Usability Scale.',
    tags: ['Laravel', 'MySQL', 'Bootstrap'],
    image: { name: 'pos', alt: 'Landing page of the Resto Diniyyah Puteri point-of-sale web app' },
    links: { repo: 'https://github.com/Fachr1Ahmad/restoDiniyyah' },
    caseStudy: {
      problem:
        'The Diniyyah Puteri restaurant recorded transactions by hand, which delayed its financial reports by up to three days.',
      data: '[WHAT THE SYSTEM STORES — e.g. menu items, orders, payments, users]',
      process:
        'I built a web-based point-of-sale with Laravel and MySQL as my undergraduate thesis, then evaluated it with its users using the System Usability Scale (SUS).',
      insight: '[WHAT YOU LEARNED FROM USERS DURING TESTING]',
      impact: 'A SUS score of 88/100. [EFFECT ON REPORTING TIME, IF MEASURED]',
    },
  },
  {
    slug: 'cms-diniyyah-puteri',
    title: 'CMS Profile — Diniyyah Puteri',
    category: 'Web',
    year: '2026',
    role: 'Solo full-stack developer · Remote',
    summary:
      'Perguruan Diniyyah Puteri needed an institutional website with managed content → a React + Laravel CMS on a 12-table schema with 3 user roles.',
    tags: ['React', 'TypeScript', 'Laravel', 'MySQL'],
    image: { name: 'cms', alt: 'Homepage of the Perguruan Diniyyah Puteri Padang Panjang website' },
    links: {},
    caseStudy: {
      problem:
        'Perguruan Diniyyah Puteri Padang Panjang needed an institutional website with a content management system. [WHAT WAS WRONG BEFORE]',
      data: 'A 12-table MySQL schema with 3 user roles. [MAIN CONTENT TYPES]',
      process:
        "I gathered requirements with the school's IT Head, then designed and shipped the site solo and remotely between December 2025 and February 2026, with React and TypeScript on a Laravel backend.",
      insight: '[ONE THING YOU LEARNED WORKING REMOTELY WITH THE CLIENT]',
      impact: '[LAUNCH STATUS, URL OR HOW STAFF USE IT]',
    },
  },
  {
    slug: 'digicoffee',
    title: 'DigiCoffee',
    category: 'Web',
    year: '[YEAR]',
    role: '[ROLE]',
    summary: '[PROBLEM] → [RESULT].',
    tags: ['Laravel', 'MySQL'],
    cover: 'Coffee',
    links: {},
    caseStudy: {
      problem: '[PROBLEM]',
      data: '[DATA]',
      process: '[PROCESS]',
      insight: '[INSIGHT]',
      impact: '[IMPACT]',
    },
  },
]

export type SkillIcon =
  | 'database'
  | 'table'
  | 'chart'
  | 'r'
  | 'python'
  | 'react'
  | 'typescript'
  | 'laravel'
  | 'mysql'
  | 'nextjs'
  | 'tailwind'
  | 'supabase'
  | 'git'
  | 'github'
  | 'appsscript'
  | 'vercel'
  | 'rust'

export const skills: { group: string; items: { name: string; icon: SkillIcon }[] }[] = [
  {
    group: 'Data',
    items: [
      { name: 'SQL Server', icon: 'database' },
      { name: 'Excel · Power Query · VBA', icon: 'table' },
      { name: 'R (data.table)', icon: 'r' },
      { name: 'Python', icon: 'python' },
      { name: 'IBM Cognos', icon: 'chart' },
    ],
  },
  {
    group: 'Web',
    items: [
      { name: 'React', icon: 'react' },
      { name: 'TypeScript', icon: 'typescript' },
      { name: 'Laravel', icon: 'laravel' },
      { name: 'MySQL', icon: 'mysql' },
      { name: 'Next.js', icon: 'nextjs' },
      { name: 'Tailwind CSS', icon: 'tailwind' },
      { name: 'Supabase', icon: 'supabase' },
    ],
  },
  {
    group: 'Tools',
    items: [
      { name: 'Git', icon: 'git' },
      { name: 'GitHub', icon: 'github' },
      { name: 'Google Apps Script', icon: 'appsscript' },
      { name: 'Vercel', icon: 'vercel' },
      { name: 'Rust (learning)', icon: 'rust' },
    ],
  },
]

export const awards = [
  {
    year: '2024',
    title: 'P2MW National Grant — Advanced Stage',
    issuer: 'Kemendikbudristek RI',
    value: 'Rp17M',
  },
  { year: '2024', title: '1st Place, Best Entrepreneurship Grant', issuer: 'Institut Teknologi Sumatera' },
  {
    year: '2023',
    title: 'P2MW National Grant — Early Stage',
    issuer: 'Kemendikbudristek RI',
    value: 'Rp14M',
  },
  {
    year: '2021',
    title: 'IENTERA Funding — selected ahead of 52 candidates',
    issuer: 'Institut Teknologi Sumatera',
  },
] as const

export const contact = {
  intro:
    'Questions about a dataset, a web project, or something on this page? Send a message — I read every one.',
  cards: [
    { label: 'GitHub', handle: 'Fachr1Ahmad', href: profile.links.github, icon: 'github' },
    { label: 'LinkedIn', handle: 'in/fachriahmad', href: profile.links.linkedin, icon: 'linkedin' },
    { label: 'Email', handle: profile.links.email, href: `mailto:${profile.links.email}`, icon: 'mail' },
  ],
} as const

// Absolute paths so they also work from case-study pages.
export const navLinks = [
  { label: 'About', href: '/#about' },
  { label: 'Journey', href: '/#journey' },
  { label: 'Projects', href: '/#projects' },
  { label: 'Contact', href: '/#contact' },
] as const
