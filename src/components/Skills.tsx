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
} from 'react-icons/si';

import type { Skill, SkillCategory } from '@/types';

import { Reveal } from './Reveal';
import { SectionHeader } from './SectionHeader';

// Also used by the admin's skill forms.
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

// The public site shows three groups; backend and frontend read as one "Web" group.
const GROUPS: { label: string; categories: SkillCategory[] }[] = [
    { label: 'Data', categories: ['data'] },
    { label: 'Web', categories: ['backend', 'frontend'] },
    { label: 'Tools', categories: ['tools'] },
];

export function Skills({ skills, index = '04' }: { skills: Skill[]; index?: string }) {
    const groups = GROUPS.map((group) => ({
        ...group,
        skills: skills.filter((skill) => group.categories.includes(skill.category)),
    })).filter((group) => group.skills.length > 0);

    return (
        <section id="skills" aria-labelledby="skills-title" className="container-page">
            <SectionHeader id="skills-title" index={index} label="Skills" title="Skills" />

            <div className="mt-12 grid grid-cols-1 gap-gutter md:grid-cols-3">
                {groups.map((group) => (
                    <Reveal key={group.label} className="card p-6">
                        <h3 className="text-large font-bold">{group.label}</h3>
                        <ul className="mt-4 flex flex-col">
                            {group.skills.map((skill) => {
                                const Icon = skillIcon(skill.name);
                                return (
                                    <li
                                        key={skill.id}
                                        className="flex min-h-touch items-center gap-4 border-t border-edge py-2"
                                    >
                                        <Icon size={20} className="shrink-0 text-muted" aria-hidden />
                                        <span className="min-w-0">
                                            <span className="block">{skill.name}</span>
                                            {skill.note && (
                                                <span className="block text-small text-muted">{skill.note}</span>
                                            )}
                                        </span>
                                    </li>
                                );
                            })}
                        </ul>
                    </Reveal>
                ))}
            </div>
        </section>
    );
}
