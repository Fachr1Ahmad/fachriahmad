'use client';

import { MaskHeading, Reveal } from './Reveal';

const eventPhoto = '/images/sambal-event.jpg';

interface Award {
    title: string;
    year: string;
    issuer: string;
    value?: string;
}

const AWARDS: Award[] = [
    {
        title: 'P2MW National Grant — Advanced Stage',
        year: '2024',
        issuer: 'Kemendikbudristek RI',
        value: 'Rp17 Juta',
    },
    {
        title: '1st Place, Best Entrepreneurship Grant',
        year: '2024',
        issuer: 'Institut Teknologi Sumatera',
    },
    {
        title: 'P2MW National Grant — Early Stage',
        year: '2023',
        issuer: 'Kemendikbudristek RI',
        value: 'Rp14 Juta',
    },
    {
        title: 'IENTERA Funding — selected ahead of 52 candidates',
        year: '2021',
        issuer: 'Institut Teknologi Sumatera',
    },
];

const CERTS = [
    { title: 'Data Visualization & Dashboards with Excel and Cognos', issuer: 'IBM', date: 'Apr 2026' },
    { title: 'Excel Basics for Data Analysis', issuer: 'IBM', date: 'Apr 2026' },
    { title: 'SQL 101', issuer: 'Ngulik Data', date: 'Apr 2026' },
    { title: 'English Proficiency (TOEFL-equivalent) — 550', issuer: 'ITERA Language Center', date: 'Jul 2025' },
];

const ventures = [
    {
        role: 'Founder',
        name: 'Sambal Salero Minang',
        period: '2023 — now',
        points: [
            'Grew a Minangkabau sambal business to Rp10–15 million in monthly revenue.',
            'Handled production, pricing, marketing, customers and cash flow myself.',
            'Won Rp31 million in national P2MW funding across two competitive rounds.',
        ],
    },
    {
        role: 'Head of Entrepreneur Dept.',
        name: 'Ikatan Keluarga Minang ITERA',
        period: '2021 — 2022',
        points: [
            'Led the team through 6 programs — all completed on target.',
            'Rp3.6 million+ net profit from merchandise and bazaars.',
            'Managed vendors and distribution for 220+ merchandise orders.',
        ],
    },
];

export function Achievements() {
    return (
        <section
            id="achievements"
            aria-labelledby="awards-title"
            className="on-dark relative mt-[var(--section)] overflow-hidden bg-night text-white section-y"
        >
            {/* Faint lane lines */}
            <div
                aria-hidden
                className="pointer-events-none absolute inset-0 opacity-[0.06]"
                style={{
                    backgroundImage:
                        'repeating-linear-gradient(90deg, transparent 0 calc(25% - 1px), #fff calc(25% - 1px) 25%)',
                }}
            />

            <div className="gutter relative text-center">
                <Reveal>
                    <span className="eyebrow text-hot">
                        <span className="size-2 rounded-full bg-hot" /> Beyond the desk
                    </span>
                </Reveal>
                <MaskHeading id="awards-title" lines={['Built a', 'Business']} className="caps mt-4 text-display" />
                <Reveal delay={0.1}>
                    <p className="text-lead mx-auto mt-6 max-w-[32rem] text-white/70">
                        Before the bank, I ran my own food business — and won national funding for it twice.
                    </p>
                </Reveal>
            </div>

            {/* Venture story: photo + two cards */}
            <div className="gutter relative mt-16 grid gap-4 lg:grid-cols-[6fr_5fr]">
                <Reveal className="card-hard relative min-h-[20rem] overflow-hidden rounded-lg bg-white/5">
                    <img
                        src={eventPhoto}
                        alt="Fachri Ahmad presenting Sambal Salero Minang at a Kemenkop UKM entrepreneurship mentoring event"
                        loading="lazy"
                        className="absolute inset-0 h-full w-full object-cover"
                    />
                    <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/80 to-transparent p-6">
                        <p className="text-[0.8125rem] font-medium text-white/80">
                            Entrepreneurship mentoring, Kemenkop UKM
                        </p>
                    </div>
                </Reveal>

                <div className="grid gap-4">
                    {ventures.map((v, i) => (
                        <Reveal
                            key={v.name}
                            delay={0.08 * (i + 1)}
                            className="card-hard rounded-lg bg-white/[0.06] p-6 md:p-8"
                        >
                            <div className="flex items-baseline justify-between gap-4">
                                <span className="text-[0.8125rem] font-semibold uppercase tracking-[0.12em] text-hot">
                                    {v.role}
                                </span>
                                <span className="text-[0.8125rem] tabular-nums text-white/50">{v.period}</span>
                            </div>
                            <h3 className="caps mt-2 text-[clamp(1.5rem,1.2rem+1vw,2.125rem)] leading-[1]">{v.name}</h3>
                            <ul className="mt-5 space-y-2">
                                {v.points.map((p) => (
                                    <li key={p} className="flex gap-3 text-[0.9375rem] text-white/75">
                                        <span className="mt-[0.6em] h-[1.5px] w-3 shrink-0 bg-white" />
                                        {p}
                                    </li>
                                ))}
                            </ul>
                        </Reveal>
                    ))}
                </div>
            </div>

            {/* Awards */}
            <h3 className="gutter relative mt-20 text-[1.5rem] font-semibold tracking-tight">Awards & Grants</h3>
            <ol className="gutter relative mt-8 grid gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
                {AWARDS.map((a, i) => (
                    <li key={a.title} className="group">
                        <Reveal delay={0.06 * i}>
                            <div className="flex items-baseline justify-between border-t-[3px] border-white pt-3">
                                <span className="caps text-[2.125rem] leading-none tabular-nums">{a.year}</span>
                                <span className="text-[0.8125rem] text-white/50">0{i + 1}</span>
                            </div>
                            <h4 className="mt-5 text-[1.0625rem] font-semibold leading-snug transition-colors duration-300 group-hover:text-hot">
                                {a.title}
                            </h4>
                            <p className="mt-1.5 text-[0.9375rem] text-white/60">{a.issuer}</p>
                            {a.value && (
                                <span className="mt-4 inline-block rounded-full bg-hot px-3 py-1 text-[0.8125rem] font-semibold">
                                    {a.value}
                                </span>
                            )}
                        </Reveal>
                    </li>
                ))}
            </ol>

            {/* Certifications */}
            <h3 className="gutter relative mt-20 text-[1.5rem] font-semibold tracking-tight">Certifications</h3>
            <ul className="gutter relative mt-8 grid gap-x-6 sm:grid-cols-2">
                {CERTS.map((c) => (
                    <li
                        key={c.title}
                        className="flex items-baseline justify-between gap-6 border-t border-white/15 py-4"
                    >
                        <span>
                            <span className="block font-semibold">{c.title}</span>
                            <span className="block text-[0.9375rem] text-white/60">{c.issuer}</span>
                        </span>
                        <span className="shrink-0 text-[0.8125rem] tabular-nums text-white/50">{c.date}</span>
                    </li>
                ))}
            </ul>
        </section>
    );
}
