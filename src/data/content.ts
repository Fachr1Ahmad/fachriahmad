// Public site copy that is not managed in the CMS. Projects, skills, experiences and posts live in
// the database and are edited in /admin; everything else on the public pages is here.

export const profile = {
    name: 'Fachri Ahmad',
    role: 'Data Analyst & Full-Stack Developer',
    headline:
        'Data Analyst & Full-Stack Developer at BRI. I analyse banking data and build the web apps that put it to work.',
    badges: ['Data Analyst @ BRI', 'Full-Stack Developer', '2× P2MW Awardee'],
    photo: {
        src: '/images/portrait-720.webp',
        width: 720,
        height: 900,
        alt: 'Black-and-white portrait of Fachri Ahmad looking at the camera',
    },
    links: {
        email: 'fachriahmad1401@gmail.com',
        github: 'https://github.com/Fachr1Ahmad',
        linkedin: 'https://www.linkedin.com/in/fachriahmad',
        // Set to '/cv/fachri-ahmad-cv.pdf' once the file is in public/cv/; every CV button stays hidden until then.
        cv: null as string | null,
    },
};

export const stats = [
    { value: '5.8M', label: 'rows in a single dataset, processed in R' },
    { value: '18', label: 'regional offices in my daily reporting' },
    { value: '100+', label: 'daily performance reports delivered' },
    { value: '2×', label: 'national P2MW grants, Rp31M in total' },
];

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
};

export type City = 'Padang Panjang' | 'Lampung' | 'Jakarta';

export const journey: {
    hook: string;
    chapters: { title: string; years: string; city: City; story: string; lesson: string }[];
} = {
    hook: 'My route into banking data went through a jar of sambal.',
    chapters: [
        {
            title: 'From Padang Panjang',
            years: 'Before 2020',
            city: 'Padang Panjang',
            story: 'I grew up in Padang Panjang, a small highland town in West Sumatra. In Minang culture, young people are expected to merantau: leave home to learn and earn their own way.',
            lesson: 'Leaving home is part of growing up, not the end of belonging somewhere.',
        },
        {
            title: 'Merantau to ITERA',
            years: '2020 – 2025',
            city: 'Lampung',
            story: 'In 2020 I moved to Lampung to study Informatics at Institut Teknologi Sumatera. My first real software work came in 2023, building the interface of a planning-analysis app during an internship at Bappeda Padang Panjang.',
            lesson: 'Code starts to matter once someone outside the classroom depends on it.',
        },
        {
            title: 'Learning business',
            years: '2021 – 2024',
            city: 'Lampung',
            story: 'I led the entrepreneurship department of Ikatan Keluarga Minang ITERA, running bazaars and merchandise sales. In 2023 I started Sambal Salero Minang, my own sambal business, and it earned two national P2MW grants.',
            lesson: 'In a business, numbers are decisions, not decoration.',
        },
        {
            title: 'Meeting real data',
            years: '2025 – 2026',
            city: 'Jakarta',
            story: 'In December 2025 I joined BRI Micro Sales Management as a Data Analyst Intern, consolidating data from 18 regional offices with VBA, Python and SQL Server. I stayed on as an Assistant Analyst, producing the daily performance report for those same offices.',
            lesson: 'Real data is messy. Make it trustworthy before you make it pretty.',
        },
        {
            title: 'A new chapter: IT Specialist at BRI',
            years: '2027',
            city: 'Jakarta',
            story: "In 2027 I join BRI's IT Data Management & Analytics team in the Enterprise Data Management & Analytics Group. [WHAT YOU WILL WORK ON — one sentence].",
            lesson: 'Reports are only as good as the systems underneath them.',
        },
        {
            title: "What's next",
            years: 'Now',
            city: 'Jakarta',
            story: "Outside work I'm learning Rust, starting by building a web app on a Rust port of the Laravel framework I already know.",
            lesson: 'Staying a beginner at something keeps me curious.',
        },
    ],
};

export const awards: { year: string; title: string; issuer: string; value?: string }[] = [
    { year: '2024', title: 'P2MW National Grant — Advanced Stage', issuer: 'Kemendikbudristek RI', value: 'Rp17M' },
    { year: '2024', title: '1st Place, Best Entrepreneurship Grant', issuer: 'Institut Teknologi Sumatera' },
    { year: '2023', title: 'P2MW National Grant — Early Stage', issuer: 'Kemendikbudristek RI', value: 'Rp14M' },
    { year: '2021', title: 'IENTERA Funding — selected ahead of 52 candidates', issuer: 'Institut Teknologi Sumatera' },
];

export const contactIntro =
    'Questions about a dataset, a web project, or something on this page? Send a message — I read every one.';

export const navLinks = [
    { label: 'About', href: '/#about' },
    { label: 'Journey', href: '/#journey' },
    { label: 'Projects', href: '/#projects' },
    { label: 'Blog', href: '/blog' },
    { label: 'Contact', href: '/#contact' },
];
