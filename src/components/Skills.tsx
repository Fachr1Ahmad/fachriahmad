'use client';

import { m } from 'framer-motion';
import { BarChart3, Server, ShieldCheck, Sparkles, Table } from 'lucide-react';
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
    SiTypescript,
} from 'react-icons/si';

import { fadeUp, stagger } from '@/lib/motion';
import type { Skill, SkillCategory } from '@/types';

import { Section } from './Section';

// Also used by the admin's skill forms.
export const CATEGORIES: { key: SkillCategory; label: string; blurb: string }[] = [
    { key: 'data', label: 'Data', blurb: 'Daily reporting, cleaning and automation at national scale.' },
    { key: 'backend', label: 'Backend', blurb: 'APIs, databases and the admin panels behind the pages.' },
    { key: 'frontend', label: 'Frontend', blurb: 'Interfaces for schools, businesses and internal teams.' },
    { key: 'tools', label: 'Tools', blurb: 'The kit that keeps work versioned, automated and designed.' },
];

const ICONS: [RegExp, React.ElementType][] = [
    [/sql server/i, Server],
    [/excel|vba/i, Table],
    [/\br\b|data\.table/i, SiR],
    [/python/i, SiPython],
    [/cognos|dashboard|power bi/i, BarChart3],
    [/credit|risk/i, ShieldCheck],
    [/rust/i, SiRust],
    [/laravel/i, SiLaravel],
    [/mysql/i, SiMysql],
    [/supabase/i, SiSupabase],
    [/typescript/i, SiTypescript],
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

// The public site shows three groups; backend and frontend read as one "Web" group.
const GROUPS: { label: string; categories: SkillCategory[] }[] = [
    { label: 'Data', categories: ['data'] },
    { label: 'Web', categories: ['backend', 'frontend'] },
    { label: 'Tools', categories: ['tools'] },
];

export function Skills({ skills }: { skills: Skill[] }) {
    return (
        <Section section="skills" tone="alt">
            <SkillGroups skills={skills} />
        </Section>
    );
}

/** Icon cards per group: group name on the left, cards on the right. Also used on /about. */
export function SkillGroups({ skills }: { skills: Skill[] }) {
    const groups = GROUPS.map((group) => ({
        ...group,
        skills: skills.filter((skill) => group.categories.includes(skill.category)),
    })).filter((group) => group.skills.length > 0);

    return (
        <div className="space-y-12">
            {groups.map((group) => (
                <m.div
                    key={group.label}
                    variants={stagger}
                    initial="hidden"
                    whileInView="show"
                    viewport={{ once: true, margin: '0px 0px -80px 0px' }}
                    className="grid grid-cols-1 items-start gap-gutter md:grid-cols-12"
                >
                    <h3 className="section-label md:col-span-3">{group.label}</h3>
                    <ul className="grid grid-cols-1 gap-3 sm:grid-cols-2 md:col-span-9 xl:grid-cols-3">
                        {group.skills.map((skill) => {
                            const Icon = skillIcon(skill.name);
                            return (
                                <m.li
                                    key={skill.id}
                                    variants={fadeUp}
                                    className="card flex items-center gap-4 px-5 py-4 text-muted transition-colors duration-300 hover:border-fg hover:text-fg"
                                >
                                    <Icon size={24} aria-hidden className="shrink-0" />
                                    <span>
                                        <span className="block text-body font-bold text-fg">{skill.name}</span>
                                        {skill.note && (
                                            <span className="block text-small text-muted">{skill.note}</span>
                                        )}
                                    </span>
                                </m.li>
                            );
                        })}
                    </ul>
                </m.div>
            ))}
        </div>
    );
}
