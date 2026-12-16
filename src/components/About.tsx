'use client';

import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Plus } from 'lucide-react';
import type { ExperienceItem } from '@/types';
import { EASE, MaskHeading, Reveal } from './Reveal';

const asset = (name: string) => `/images/${name}`;

const go = (id: string) => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });

/** "Two places to train" — the two halves of the work, each with a spec row underneath. */
const sides = [
    {
        photo: asset('portrait.jpg'),
        pos: '50% 25%',
        when: 'Mon to Fri, BRI Head Office',
        title: ['Numbers that', 'steer 18 offices'],
        cta: 'Experience',
        target: 'experience',
        specs: [
            { k: 'Role', v: 'Assistant Analyst' },
            { k: 'Reports', v: '100+ daily editions' },
            { k: 'Largest dataset', v: '5.8M rows in R' },
        ],
    },
    {
        photo: asset('sambal-event.jpg'),
        pos: '45% 50%',
        when: 'Evenings & weekends, since 2023',
        title: ['Code and a', 'sambal business'],
        cta: 'Projects',
        target: 'projects',
        specs: [
            { k: 'Stack', v: 'React · Laravel · SQL' },
            { k: 'Business', v: 'Rp10–15M a month' },
            { k: 'Grants', v: 'Rp31M national P2MW' },
        ],
    },
];

export function About({ experiences, showSides = true }: { experiences: ExperienceItem[]; showSides?: boolean }) {
    const [open, setOpen] = useState(-1);

    return (
        <section
            id="about"
            aria-labelledby={showSides ? 'about-title' : undefined}
            className="relative bg-paper section-t"
        >
            {showSides && (
                <>
                    {/* Two sides */}
                    <div className="gutter">
                        <Reveal>
                            <h2 id="about-title" className="mb-8 text-[1.5rem] font-semibold tracking-tight md:mb-10">
                                Two Sides of the Work
                            </h2>
                        </Reveal>

                        <div className="grid gap-x-6 gap-y-10 md:grid-cols-2">
                            {sides.map((s, i) => (
                                <Reveal key={s.cta} delay={0.08 * i}>
                                    <article className="card-hard group relative aspect-[4/5] overflow-hidden rounded-lg bg-grey md:aspect-[5/6]">
                                        <img
                                            src={s.photo}
                                            alt=""
                                            loading="lazy"
                                            className="absolute inset-0 h-full w-full object-cover transition-transform duration-1000 [transition-timing-function:cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.04]"
                                            style={{ objectPosition: s.pos }}
                                        />
                                        <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/10 to-transparent" />
                                        <div className="absolute inset-x-0 bottom-0 p-6 text-white md:p-8">
                                            <p className="text-[0.9375rem] font-medium">{s.when}</p>
                                            <h3 className="caps mt-2 text-[clamp(1.75rem,1.3rem+1.5vw,2.5rem)] leading-[0.95]">
                                                {s.title.map((l) => (
                                                    <span key={l} className="block">
                                                        {l}
                                                    </span>
                                                ))}
                                            </h3>
                                            <button
                                                onClick={() => go(s.target)}
                                                className="pill mt-6 bg-hot text-white hover:bg-white hover:text-night"
                                            >
                                                {s.cta}
                                            </button>
                                        </div>
                                    </article>
                                    <dl className="mt-4 grid grid-cols-3 gap-2">
                                        {s.specs.map((sp) => (
                                            <div key={sp.k} className="border-t border-line pt-2.5">
                                                <dt className="text-[0.8125rem] text-mid">{sp.k}</dt>
                                                <dd className="text-[0.9375rem] font-semibold">{sp.v}</dd>
                                            </div>
                                        ))}
                                    </dl>
                                </Reveal>
                            ))}
                        </div>
                    </div>
                </>
            )}

            {/* Experience — "The Method" list */}
            <div id="experience" className="gutter grid gap-12 section-t lg:grid-cols-[5fr_7fr] lg:gap-6">
                <div>
                    <MaskHeading lines={['The Track', 'Record']} className="caps text-h2" />
                    <Reveal delay={0.1}>
                        <p className="text-lead mt-6 max-w-[24rem] text-mid">
                            {experiences.length} stops so far. Every one of them ended with something shipped or
                            reported on time.
                        </p>
                    </Reveal>
                </div>

                <ol className="border-t border-ink">
                    {experiences.map((e, i) => {
                        const isOpen = open === i;
                        return (
                            <li key={e.id} className="border-b border-ink">
                                <button
                                    type="button"
                                    aria-expanded={isOpen}
                                    onClick={() => setOpen(isOpen ? -1 : i)}
                                    className="group grid w-full cursor-pointer grid-cols-[3rem_1fr_auto] items-center py-6 text-left md:grid-cols-[3.5rem_1fr_auto] md:py-7"
                                >
                                    <span className="text-[0.8125rem] font-medium tabular-nums">
                                        {String(i + 1).padStart(2, '0')}
                                    </span>
                                    <span className="caps text-h3 transition-colors duration-300 group-hover:text-hot">
                                        {e.organization}
                                    </span>
                                    <span className="ml-4 flex items-center gap-4">
                                        <span className="hidden text-[0.8125rem] tabular-nums text-mid sm:inline">
                                            {e.period}
                                        </span>
                                        <Plus
                                            size={20}
                                            className={`transition-transform duration-500 ${isOpen ? 'rotate-45' : ''}`}
                                        />
                                    </span>
                                </button>
                                <AnimatePresence initial={false}>
                                    {isOpen && (
                                        <motion.div
                                            initial={{ height: 0, opacity: 0 }}
                                            animate={{ height: 'auto', opacity: 1 }}
                                            exit={{ height: 0, opacity: 0 }}
                                            transition={{ duration: 0.6, ease: EASE }}
                                            className="overflow-hidden"
                                        >
                                            <div className="pb-8 pl-12 md:pl-14">
                                                <p className="font-semibold">{e.role}</p>
                                                <p className="text-[0.8125rem] text-mid">
                                                    <span className="sm:hidden">{e.period} · </span>
                                                    {e.location}
                                                </p>
                                                <div
                                                    className="rich-text mt-3 text-mid"
                                                    dangerouslySetInnerHTML={{ __html: e.description_html }}
                                                />
                                            </div>
                                        </motion.div>
                                    )}
                                </AnimatePresence>
                            </li>
                        );
                    })}
                </ol>
            </div>
        </section>
    );
}
