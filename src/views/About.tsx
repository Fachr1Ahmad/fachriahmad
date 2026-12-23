'use client';

import { AboutBody } from '@/components/About';
import { TimelineEntry } from '@/components/Journey';
import { SectionHeader } from '@/components/SectionHeader';
import { SkillGroups } from '@/components/Skills';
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
            <section
                aria-labelledby="about-title"
                className="container-page pt-36 pb-section-sm md:pt-40 md:pb-section"
            >
                <SectionHeader
                    as="h1"
                    id="about-title"
                    label="01 — About"
                    title={['About', 'Me.']}
                    className="mb-12 md:mb-16"
                />
                <AboutBody lead />
            </section>

            <section id="experience" aria-labelledby="experience-title" className="section bg-bg-alt [--tone:var(--color-bg-alt)]">
                <div className="container-page">
                    <SectionHeader
                        id="experience-title"
                        label="02 — Experience"
                        title={['All', 'Experience.']}
                        className="mb-12 md:mb-16"
                    />
                    <ol>
                        {experiences.map((item) => (
                            <TimelineEntry
                                key={item.id}
                                period={item.period}
                                badge={item.is_current ? <span className="badge-accent">Current</span> : undefined}
                                title={item.role}
                                meta={item.location ? `${item.organization} · ${item.location}` : item.organization}
                            >
                                {item.description_html && (
                                    <div
                                        className="prose-site mt-6"
                                        dangerouslySetInnerHTML={{ __html: item.description_html }}
                                    />
                                )}
                            </TimelineEntry>
                        ))}
                    </ol>
                </div>
            </section>

            <section id="skills" aria-labelledby="skills-title" className="section">
                <div className="container-page">
                    <SectionHeader
                        id="skills-title"
                        label="03 — Skills"
                        title={['Skills', '& Tools.']}
                        className="mb-12 md:mb-16"
                    />
                    <SkillGroups skills={skills} />
                </div>
            </section>
        </PublicLayout>
    );
}
