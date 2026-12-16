'use client';

import { motion } from 'framer-motion';
import { EASE } from './Reveal';
import { Bars } from './Navigation';

const asset = (name: string) => `/images/${name}`;

/** Four photo lanes, read left to right as a short timeline. */
const strips = [
    { src: asset('minang.jpg'), year: '2023', label: 'Sambal Salero Minang', pos: '50% 40%' },
    { src: asset('sambal-event.jpg'), year: '2024', label: 'P2MW National Grant', pos: '45% 50%' },
    { src: asset('portrait.jpg'), year: '2025', label: 'CS Graduate, ITERA', pos: '50% 30%' },
    { src: asset('profile.png'), year: '2026', label: 'BRI Head Office', pos: '50% 20%' },
];

const ticker = [
    'Data & Reporting',
    'BRI Head Office',
    '5M+ Rows',
    'SQL Server',
    '18 Regional Offices',
    'Process Automation',
    '2× P2MW Grantee',
];

export function Hero() {
    return (
        <>
            <section
                id="hero"
                aria-labelledby="hero-title"
                className="on-dark relative h-svh min-h-[38rem] overflow-hidden bg-night text-white"
            >
                {/* Photo lanes */}
                <div className="absolute inset-0 grid grid-cols-2 md:grid-cols-4">
                    {strips.map((s, i) => (
                        <motion.figure
                            key={s.year}
                            initial={{ opacity: 0, y: 40 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 1.2, delay: 0.1 * i, ease: EASE }}
                            className={`relative overflow-hidden ${i < 2 ? 'hidden md:block' : ''}`}
                        >
                            <img
                                src={s.src}
                                alt=""
                                className="h-full w-full object-cover"
                                style={{ objectPosition: s.pos }}
                            />
                            <figcaption className="absolute bottom-4 left-4 z-10 flex gap-2 text-[0.8125rem] font-semibold md:left-5">
                                <span className="tabular-nums text-white/70">{s.year}</span>
                                {s.label}
                            </figcaption>
                        </motion.figure>
                    ))}
                </div>
                {/* Shade so the headline reads on any photo */}
                <div className="absolute inset-0 bg-black/45" />
                <div className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-black/70 to-transparent" />

                <div className="gutter relative z-10 flex h-full flex-col items-center justify-center text-center">
                    <h1 id="hero-title" className="caps text-display">
                        <span className="block overflow-hidden pb-[0.04em]">
                            <motion.span
                                className="block"
                                initial={{ y: '105%' }}
                                animate={{ y: 0 }}
                                transition={{ duration: 1.1, delay: 0.35, ease: EASE }}
                            >
                                Data Into Decisions
                            </motion.span>
                        </span>
                    </h1>

                    <motion.p
                        initial={{ opacity: 0, y: 12 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.9, delay: 0.6, ease: EASE }}
                        className="text-lead mt-4 max-w-[30rem] font-medium"
                    >
                        Fachri Ahmad — data, reporting & process automation at BRI Head Office. Reports by day, web
                        tools and a sambal business on the side.
                    </motion.p>

                    <motion.div
                        initial={{ opacity: 0, y: 12 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.9, delay: 0.75, ease: EASE }}
                        className="mt-7 flex flex-wrap justify-center gap-2"
                    >
                        <button
                            onClick={() => document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' })}
                            className="pill bg-hot text-white hover:bg-white hover:text-night"
                        >
                            See Projects
                        </button>
                    </motion.div>
                </div>
            </section>

            {/* Ticker */}
            <div
                className="on-dark relative overflow-hidden border-y-2 border-hot bg-night py-3 text-white"
                aria-hidden
            >
                <div className="flex w-max animate-[ticker_40s_linear_infinite]">
                    {[0, 1].map((copy) => (
                        <div key={copy} className="flex shrink-0 items-center">
                            {ticker.map((t) => (
                                <span key={t} className="flex items-center">
                                    <span className="caps whitespace-nowrap px-6 text-[clamp(1.5rem,1rem+1.8vw,2.5rem)] leading-none">
                                        {t}
                                    </span>
                                    <Bars className="h-6 text-hot md:h-8" />
                                </span>
                            ))}
                        </div>
                    ))}
                </div>
            </div>
        </>
    );
}
