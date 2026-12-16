'use client';

import { About as TrackRecord } from '@/components/About';
import { MaskHeading, Reveal } from '@/components/Reveal';
import { CATEGORIES, skillIcon } from '@/components/Skills';
import { PublicLayout } from '@/layouts/PublicLayout';
import type { ExperienceItem, Skill } from '@/types';

interface Props {
    experiences: ExperienceItem[];
    skills: Skill[];
}

function Level({ value }: { value: number }) {
    return (
        <span className="flex gap-1" role="img" aria-label={`Level ${value} of 5`}>
            {[1, 2, 3, 4, 5].map((step) => (
                <span
                    key={step}
                    className={`h-2 w-4 rounded-full border-2 border-ink ${step <= value ? 'bg-hot' : 'bg-transparent'}`}
                />
            ))}
        </span>
    );
}

export default function AboutPage({ experiences, skills }: Props) {
    return (
        <PublicLayout>
            <section className="gutter pt-32 md:pt-40">
                <MaskHeading as="h1" lines={['Data by day,', 'code by night']} className="caps text-display" />
                <Reveal delay={0.1}>
                    <p className="text-lead mt-6 max-w-[38rem] text-mid">
                        Informatics graduate from ITERA working in data management & analytics, with a second life
                        building full-stack web apps in Laravel and React.
                    </p>
                </Reveal>
            </section>

            <TrackRecord experiences={experiences} showSides={false} />

            <section id="skills" aria-labelledby="skills-title" className="gutter section-y">
                <MaskHeading id="skills-title" lines={['Skills by', 'lane']} className="caps text-h2" />
                <div className="mt-12 grid gap-6 md:grid-cols-2 xl:grid-cols-4">
                    {CATEGORIES.map((category, i) => {
                        const items = skills.filter((skill) => skill.category === category.key);
                        if (items.length === 0) return null;
                        return (
                            <Reveal key={category.key} delay={i * 0.06} className="card-hard rounded-lg p-6">
                                <h3 className="caps text-h3">{category.label}</h3>
                                <p className="mt-1 text-[0.9375rem] text-mid">{category.blurb}</p>
                                <ul className="mt-5 border-t-[3px] border-ink">
                                    {items.map((skill) => {
                                        const Icon = skillIcon(skill.name);
                                        return (
                                            <li
                                                key={skill.id}
                                                className="flex items-center gap-3 border-b border-line py-3"
                                            >
                                                <Icon size={18} className="shrink-0 text-hot" aria-hidden />
                                                <span className="min-w-0 flex-1">
                                                    <span className="block font-semibold">{skill.name}</span>
                                                    {skill.note && (
                                                        <span className="block text-[0.8125rem] text-mid">
                                                            {skill.note}
                                                        </span>
                                                    )}
                                                </span>
                                                <Level value={skill.level} />
                                            </li>
                                        );
                                    })}
                                </ul>
                            </Reveal>
                        );
                    })}
                </div>
            </section>
        </PublicLayout>
    );
}
