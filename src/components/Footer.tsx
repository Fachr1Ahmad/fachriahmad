'use client';

import { ArrowUp } from 'lucide-react';
import { Bars } from './Navigation';
import { EMAIL, GITHUB, LINKEDIN, LOCATION } from './socials';

const columns = [
    {
        title: 'Contact',
        links: [{ label: EMAIL, href: `mailto:${EMAIL}` }],
    },
    {
        title: 'Follow',
        links: [
            { label: GITHUB.label, href: GITHUB.href },
            { label: LINKEDIN.label, href: LINKEDIN.href },
        ],
    },
    {
        title: 'Based in',
        links: [{ label: LOCATION }],
    },
];

export function Footer() {
    const year = new Date().getFullYear();

    return (
        <footer className="on-dark relative overflow-hidden bg-night pt-20 text-white">
            <div className="gutter grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
                <div>
                    <p className="caps text-[2.5rem] leading-[0.9]">
                        Thanks for
                        <br />
                        <span className="text-hot">stopping by.</span>
                    </p>
                </div>
                {columns.map((col) => (
                    <div key={col.title}>
                        <p className="text-[0.8125rem] font-semibold uppercase tracking-[0.12em] text-white/50">
                            {col.title}
                        </p>
                        <ul className="mt-4 space-y-2">
                            {col.links.map((l) => (
                                <li key={l.label} className="break-words">
                                    {'href' in l && l.href ? (
                                        <a
                                            href={l.href}
                                            target="_blank"
                                            rel="noreferrer"
                                            className="underline-offset-4 hover:underline"
                                        >
                                            {l.label}
                                        </a>
                                    ) : (
                                        <span className="text-white/80">{l.label}</span>
                                    )}
                                </li>
                            ))}
                        </ul>
                    </div>
                ))}
            </div>

            {/* Giant wordmark */}
            <p
                aria-hidden
                className="caps mt-16 flex select-none items-center justify-center gap-[0.06em] text-[clamp(3.5rem,15vw,16rem)] leading-[0.9] tracking-[-0.03em] text-white"
            >
                <Bars className="h-[0.55em] text-hot" />
                Fachri
            </p>

            <div className="gutter flex flex-wrap items-center justify-between gap-4 border-t border-white/15 py-6 text-[0.8125rem] text-white/60">
                <span>© {year} Fachri Ahmad · Informatics Engineering, ITERA</span>
                <button
                    onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
                    className="inline-flex items-center gap-1.5 font-semibold text-white hover:text-hot"
                >
                    Back to top <ArrowUp size={14} />
                </button>
            </div>
        </footer>
    );
}
