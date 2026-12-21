'use client';

import { About } from '@/components/About';
import { Reveal } from '@/components/Reveal';
import { SectionHeader } from '@/components/SectionHeader';
import { Skills } from '@/components/Skills';
import { PublicLayout } from '@/layouts/PublicLayout';
import type { ExperienceItem, Skill } from '@/types';

interface Props {
    experiences: ExperienceItem[];
    skills: Skill[];
}

// The CV-style page: the home About section, then every experience from the CMS, then skills.
export default function AboutPage({ experiences, skills }: Props) {
    return (
        <PublicLayout>
            <div className="pt-section-sm">
                <About lead />
            </div>

            <section id="experience" aria-labelledby="experience-title" className="container-page">
                <SectionHeader id="experience-title" index="02" label="Experience" title="Experience" />
                <ol className="mt-12 border-b border-edge">
                    {experiences.map((item) => (
                        <Reveal
                            as="li"
                            key={item.id}
                            className="grid grid-cols-1 items-start gap-2 border-t border-edge py-6 md:grid-cols-12 md:gap-gutter"
                        >
                            <p className="font-mono text-small text-muted md:col-span-3">
                                {item.period}
                                {item.is_current && <span className="ml-2 text-accent">· Now</span>}
                            </p>
                            <div className="md:col-span-9">
                                <h3 className="text-large font-bold">{item.role}</h3>
                                <p className="mt-1 text-small text-muted">
                                    {item.organization}
                                    {item.location && ` · ${item.location}`}
                                </p>
                                {item.description_html && (
                                    <div
                                        className="prose-site mt-4"
                                        dangerouslySetInnerHTML={{ __html: item.description_html }}
                                    />
                                )}
                            </div>
                        </Reveal>
                    ))}
                </ol>
            </section>

            <Skills skills={skills} index="03" />
        </PublicLayout>
    );
}
