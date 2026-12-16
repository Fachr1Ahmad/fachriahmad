'use client';

import { useState } from 'react';
import { Link } from '@/lib/inertia';
import { AnimatePresence, motion } from 'framer-motion';
import {
    SiFigma,
    SiGit,
    SiGoogleappsscript,
    SiLaravel,
    SiMysql,
    SiNextdotjs,
    SiPython,
    SiR,
    SiReact,
    SiRust,
    SiSupabase,
    SiTailwindcss,
} from 'react-icons/si';
import { BarChart3, Server, ShieldCheck, Sparkles, Table } from 'lucide-react';
import type { Skill, SkillCategory } from '@/types';
import { EASE, MaskHeading, Reveal } from './Reveal';

const songket = '/images/songket.jpg';

export const CATEGORIES: { key: SkillCategory; label: string; blurb: string }[] = [
    { key: 'data', label: 'Data', blurb: 'Daily reporting, cleaning and automation at national scale.' },
    { key: 'backend', label: 'Backend', blurb: 'APIs, databases and the admin panels behind the pages.' },
    { key: 'frontend', label: 'Frontend', blurb: 'Interfaces for schools, businesses and internal teams.' },
    { key: 'tools', label: 'Tools', blurb: 'The kit that keeps work versioned, automated and designed.' },
];

const ICONS: [RegExp, React.ElementType][] = [
    [/sql server/i, Server],
    [/excel/i, Table],
    [/\br\b|data\.table/i, SiR],
    [/python/i, SiPython],
    [/cognos|dashboard/i, BarChart3],
    [/credit|risk/i, ShieldCheck],
    [/rust/i, SiRust],
    [/laravel/i, SiLaravel],
    [/mysql/i, SiMysql],
    [/supabase/i, SiSupabase],
    [/react/i, SiReact],
    [/next/i, SiNextdotjs],
    [/tailwind/i, SiTailwindcss],
    [/git/i, SiGit],
    [/apps script/i, SiGoogleappsscript],
    [/figma/i, SiFigma],
];

export function skillIcon(name: string): React.ElementType {
    return ICONS.find(([pattern]) => pattern.test(name))?.[1] ?? Sparkles;
}

export function Skills({ skills }: { skills: Skill[] }) {
    const tabs = CATEGORIES.filter((category) => skills.some((skill) => skill.category === category.key));
    const [tab, setTab] = useState<SkillCategory>(tabs[0]?.key ?? 'data');
    const list = skills.filter((skill) => skill.category === tab);
    const current = CATEGORIES.find((category) => category.key === tab);

    return (
        <section id="skills" aria-labelledby="skills-title" className="gutter relative bg-paper section-t">
            <Reveal>
                <div className="card-hard relative grid gap-10 overflow-hidden rounded-lg bg-night p-6 text-white md:p-10 lg:grid-cols-[1fr_minmax(0,30rem)] lg:items-start lg:p-12">
                    <img src={songket} alt="" loading="lazy" className="absolute inset-0 h-full w-full object-cover" />
                    <div className="absolute inset-0 bg-gradient-to-r from-black/85 via-black/60 to-black/30" />

                    <div className="relative">
                        <MaskHeading id="skills-title" lines={['Pick Your', 'Lane']} className="caps text-h2" />
                        <p className="text-lead mt-5 max-w-[22rem] text-white/85">
                            Four lanes I work in. Pick one to see the tools I use every week.
                        </p>
                    </div>

                    <div className="relative rounded-lg border-2 border-ink bg-paper p-5 text-ink shadow-[6px_6px_0_0_var(--color-hot)] md:p-6">
                        <div className="flex items-baseline justify-between gap-4">
                            <p className="text-[0.8125rem] text-mid">Choose a lane</p>
                            <p className="text-[0.8125rem] font-semibold tabular-nums">{list.length} tools</p>
                        </div>
                        <div role="tablist" aria-label="Skill lanes" className="mt-3 flex flex-wrap gap-2">
                            {tabs.map(({ key, label }) => {
                                const active = tab === key;
                                return (
                                    <button
                                        key={key}
                                        type="button"
                                        role="tab"
                                        aria-selected={active}
                                        onClick={() => setTab(key)}
                                        className={`relative h-10 cursor-pointer rounded-full px-4 text-[0.9375rem] font-semibold transition-colors duration-300 ${
                                            active ? 'text-paper' : 'pill-outline'
                                        }`}
                                    >
                                        {active && (
                                            <motion.span
                                                layoutId="skill-tab"
                                                className="absolute inset-0 rounded-full bg-ink"
                                                transition={{ duration: 0.5, ease: EASE }}
                                            />
                                        )}
                                        <span className="relative">{label}</span>
                                    </button>
                                );
                            })}
                        </div>

                        <div className="mt-5 border-t-[3px] border-ink pt-4">
                            <p className="caps text-[1.5rem] leading-none">{current?.label} lane</p>
                            <p className="mt-1.5 text-[0.9375rem] text-mid">{current?.blurb}</p>
                        </div>

                        <ul className="mt-4 grid grid-cols-2 gap-x-4">
                            <AnimatePresence mode="popLayout" initial={false}>
                                {list.map((skill, i) => {
                                    const Icon = skillIcon(skill.name);
                                    return (
                                        <motion.li
                                            key={skill.id}
                                            initial={{ opacity: 0, y: 10 }}
                                            animate={{ opacity: 1, y: 0 }}
                                            exit={{ opacity: 0 }}
                                            transition={{ duration: 0.4, delay: i * 0.03, ease: EASE }}
                                            className="flex items-center gap-3 border-t border-line py-3"
                                        >
                                            <Icon size={18} className="shrink-0 text-hot" aria-hidden />
                                            <span className="min-w-0">
                                                <span className="block truncate text-[0.9375rem] font-semibold">
                                                    {skill.name}
                                                </span>
                                                {skill.note && (
                                                    <span className="block truncate text-[0.8125rem] text-mid">
                                                        {skill.note}
                                                    </span>
                                                )}
                                            </span>
                                        </motion.li>
                                    );
                                })}
                            </AnimatePresence>
                        </ul>

                        <Link
                            href="/projects"
                            className="pill mt-5 h-12 w-full bg-hot text-white hover:bg-ink hover:text-paper"
                        >
                            See it in the projects
                        </Link>
                    </div>
                </div>
            </Reveal>
        </section>
    );
}
