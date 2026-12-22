// Public site copy that is not managed in the CMS. Projects, skills, experiences and posts live in
// the database and are edited in /admin; everything else on the public pages is here.
// Anything in [BRACKETS] still needs real content.

export const profile = {
    name: 'Fachri Ahmad',
    role: 'Data Analyst & Full-Stack Developer',
    summary: 'I turn banking data into daily decisions at BRI, and build the web apps that put that data to work.',
    location: 'Jakarta, Indonesia',
    badges: ['Data Analyst @ BRI', 'Full-Stack Developer', '2× P2MW Awardee'],
    photo: {
        src: '/images/portrait-560.webp',
        width: 560,
        height: 809,
        alt: 'Portrait of Fachri Ahmad in a navy jacket, looking at the camera',
    },
    links: {
        email: 'fachriahmad1401@gmail.com',
        github: 'https://github.com/Fachr1Ahmad',
        linkedin: 'https://www.linkedin.com/in/fachriahmad',
        // Set to '/cv/fachri-ahmad-cv.pdf' once the file is in public/cv/; every CV button stays hidden until then.
        cv: null as string | null,
    },
};

// Home page sections, numbered in page order so every "§ 0X" label stays consistent.
export const sections = {
    about: { id: 'about', label: 'About', title: ['About', 'Me.'] },
    journey: { id: 'journey', label: 'Experience', title: ['My', 'Journey.'] },
    skills: { id: 'skills', label: 'Skills', title: ['Skills', '& Tools.'] },
    work: { id: 'work', label: 'Work', title: ['Selected', 'Work.'] },
    awards: { id: 'awards', label: 'Awards', title: ['Awards', '& Grants.'] },
    contact: { id: 'contact', label: 'Contact', title: ['Contact', 'Me.'] },
} as const;

export type SectionKey = keyof typeof sections;

export const sectionOrder: SectionKey[] = ['about', 'journey', 'skills', 'work', 'awards', 'contact'];

export const sectionNumber = (key: SectionKey) => String(sectionOrder.indexOf(key) + 1).padStart(2, '0');

export const navLinks: { label: string; href: string; number?: string }[] = [
    ...sectionOrder.map((key) => ({
        label: sections[key].label,
        href: `/#${sections[key].id}`,
        number: sectionNumber(key),
    })),
    { label: 'Blog', href: '/blog' },
];

export const stats = [
    { value: '5.8M', label: 'Rows in one dataset, processed in R' },
    { value: '18', label: 'Regional offices in my daily reporting' },
    { value: '4', label: 'Roles across banking, web, campus & government' },
    { value: '2×', label: 'National P2MW grant awardee' },
];

// In bio paragraphs, **double asterisks** mark the keywords printed in bold white.
export const about = {
    photo: {
        src: '/images/about-438.webp',
        width: 438,
        height: 548,
        alt: 'Fachri Ahmad with Sambal Salero Minang products at an entrepreneurship mentoring event in Bandar Lampung, 2024',
    },
    caption: 'Fachri Ahmad · Padang Panjang, Indonesia',
    bio: [
        '**Banking data** is my day job. At BRI I turn data from **18 regional offices** into daily performance reports and dashboards, with **SQL Server, R, Python** and Excel automation.',
        '**Full-stack web apps** are the other half. I build with **Laravel, React and TypeScript**: school websites, content management systems and point-of-sale apps, usually solo, from requirements to deployment.',
        'I grew up in **Padang Panjang, West Sumatra**, studied Informatics at **ITERA** in Lampung, and now live in **Jakarta**.',
    ],
    quote: 'Real data is messy. Make it trustworthy before you make it pretty.',
    facts: [
        { label: 'Based in', value: 'Jakarta' },
        { label: 'Education', value: 'B.Sc. Informatics, ITERA (2020–2025)' },
        { label: 'Focus', value: 'Data analytics · Web development' },
    ],
};

export type JourneyCategory = 'Banking' | 'Web Dev' | 'Academic' | 'Gov';

export type JourneyItem = {
    role: string;
    organization: string;
    location: string;
    period: string;
    category: JourneyCategory;
    points: string[];
};

// The home timeline. The full, CMS-managed experience list is on /about.
export const journey: { items: JourneyItem[]; next: { title: string; period: string; text: string } } = {
    items: [
        {
            role: 'Data Analyst Intern → Assistant Analyst',
            organization: 'BRI · Micro Sales Management',
            location: 'Jakarta',
            period: 'Dec 2025 – Present',
            category: 'Banking',
            points: [
                'Automated the consolidation of sales data from 18 regional offices with VBA and Python.',
                'Built SQL Server and Excel workflows to clean and segment databases for sales planning.',
                'Since July 2026: daily performance reports and dashboards for the same offices, and R (data.table) scripts for multi-million-row datasets Excel cannot open.',
            ],
        },
        {
            role: 'Full-Stack Developer (Remote)',
            organization: 'Perguruan Diniyyah Puteri',
            location: 'Padang Panjang',
            period: 'Dec 2025 – Feb 2026',
            category: 'Web Dev',
            points: [
                "Gathered requirements with the school's IT Head, then designed and shipped a CMS-based institutional website.",
                'React and Laravel on a 12-table MySQL database with 3 user roles.',
            ],
        },
        {
            role: 'Teaching Assistant',
            organization: 'Institut Teknologi Sumatera (ITERA)',
            location: 'Lampung',
            period: '[PERIOD]',
            category: 'Academic',
            points: ['[COURSE NAME AND WHAT YOU DID — e.g. ran lab sessions, graded assignments for N students]'],
        },
        {
            role: 'Frontend Developer Intern',
            organization: 'Bappeda Kota Padang Panjang',
            location: 'Padang Panjang',
            period: 'Jul – Aug 2023',
            category: 'Gov',
            points: [
                'Built the interface of the Musrenbang Pokir analysis app with Laravel Blade, Bootstrap and JavaScript.',
                'Excel upload, dashboard filtering and automated PDF/Excel reports, black-box tested before deployment.',
            ],
        },
    ],
    next: {
        title: 'Next: IT Specialist, BRI',
        period: '2027',
        text: 'IT Data Management & Analytics, Enterprise Data Management & Analytics Group. [WHAT YOU WILL WORK ON — one sentence]',
    },
};

export type AwardIcon = 'grant' | 'trophy' | 'award';

export const awards: { year: string; title: string; issuer: string; amount?: string; icon: AwardIcon }[] = [
    {
        year: '2024',
        title: 'P2MW National Grant — Advanced Stage',
        issuer: 'Kemendikbudristek RI',
        amount: 'Rp17 juta',
        icon: 'grant',
    },
    {
        year: '2024',
        title: '1st Place, Best Entrepreneurship Grant',
        issuer: 'Institut Teknologi Sumatera',
        icon: 'trophy',
    },
    {
        year: '2023',
        title: 'P2MW National Grant — Early Stage',
        issuer: 'Kemendikbudristek RI',
        amount: 'Rp14 juta',
        icon: 'grant',
    },
    {
        year: '2021',
        title: 'IENTERA Entrepreneurship Awardee',
        issuer: 'Institut Teknologi Sumatera · selected ahead of 52 candidates',
        icon: 'award',
    },
];

export const contactIntro =
    'Questions about a dataset, a web project, or something on this page? Send a message. I read every one.';
