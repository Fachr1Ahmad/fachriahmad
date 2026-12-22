'use client';

import { m } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { useState } from 'react';

import { Link } from '@/lib/inertia';
import { duration, ease } from '@/lib/motion';
import type { ProjectCard as Project } from '@/types';

import { ProjectCard } from './ProjectCard';
import { Section } from './Section';

const ALL = 'All';

/** Home page "Selected work": the featured projects, filterable by category without leaving the page. */
export function Projects({ projects }: { projects: Project[] }) {
    const [filter, setFilter] = useState(ALL);
    const categories = [ALL, ...new Set(projects.map((project) => project.category))];
    const shown = filter === ALL ? projects : projects.filter((project) => project.category === filter);
    const count = (category: string) =>
        category === ALL ? projects.length : projects.filter((project) => project.category === category).length;

    return (
        <Section section="work" tone="alt">
            {categories.length > 2 && (
                <div role="group" aria-label="Filter projects by category" className="mb-12 flex flex-wrap gap-3">
                    {categories.map((category) => (
                        <button
                            key={category}
                            type="button"
                            aria-pressed={filter === category}
                            onClick={() => setFilter(category)}
                            className="btn-ghost"
                        >
                            {category}
                            <span className="opacity-70">{count(category)}</span>
                        </button>
                    ))}
                </div>
            )}
            <p className="sr-only" aria-live="polite">
                Showing {shown.length} projects
            </p>

            <ProjectGrid projects={shown} />

            <Link href="/projects" className="btn-ghost mt-12">
                All projects <ArrowRight size={16} aria-hidden />
            </Link>
        </Section>
    );
}

type GridProps = { projects: Project[]; heading?: 'h2' | 'h3' };

/** Two columns; with an odd count the last card spans both, so the grid never leaves an empty slot. */
export function ProjectGrid({ projects, heading }: GridProps) {
    return (
        <ul className="grid grid-cols-1 items-stretch gap-gutter md:grid-cols-2">
            {projects.map((project, i) => {
                const wide = projects.length % 2 === 1 && i === projects.length - 1;
                return (
                    <m.li
                        key={project.slug}
                        className={wide ? 'md:col-span-2' : undefined}
                        initial={{ opacity: 0, y: 16 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: duration.base, ease }}
                    >
                        <ProjectCard project={project} heading={heading} wide={wide} />
                    </m.li>
                );
            })}
        </ul>
    );
}
