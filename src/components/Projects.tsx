'use client';

import { m } from 'framer-motion';
import { useState } from 'react';

import { Link } from '@/lib/inertia';
import { duration, ease } from '@/lib/motion';
import type { ProjectCard as Project } from '@/types';

import { ProjectCard } from './ProjectCard';
import { SectionHeader } from './SectionHeader';

const ALL = 'All';

/** Home page section: the featured projects, filterable by category without leaving the page. */
export function Projects({ projects }: { projects: Project[] }) {
    const [filter, setFilter] = useState(ALL);
    const categories = [ALL, ...new Set(projects.map((project) => project.category))];
    const shown = filter === ALL ? projects : projects.filter((project) => project.category === filter);
    const count = (category: string) =>
        category === ALL ? projects.length : projects.filter((project) => project.category === category).length;

    return (
        <section id="projects" aria-labelledby="projects-title" className="container-page">
            <SectionHeader id="projects-title" index="03" label="Projects" title="Projects" />

            {categories.length > 2 && (
                <div role="group" aria-label="Filter projects by category" className="mt-8 flex flex-wrap gap-2">
                    {categories.map((category) => (
                        <button
                            key={category}
                            type="button"
                            aria-pressed={filter === category}
                            onClick={() => setFilter(category)}
                            className={filter === category ? 'btn-primary' : 'btn-ghost'}
                        >
                            {category}
                            <span className="font-mono text-label">{count(category)}</span>
                        </button>
                    ))}
                </div>
            )}
            <p className="sr-only" aria-live="polite">
                Showing {shown.length} projects
            </p>

            <ProjectGrid projects={shown} animateKey={filter} />

            <Link href="/projects" className="btn-ghost mt-12">
                All projects
            </Link>
        </section>
    );
}

type GridProps = { projects: Project[]; animateKey?: string; heading?: 'h2' | 'h3' };

export function ProjectGrid({ projects, animateKey = '', heading }: GridProps) {
    return (
        <ul className="mt-8 grid grid-cols-1 gap-gutter md:grid-cols-2 lg:grid-cols-3">
            {projects.map((project) => (
                <m.li
                    key={`${animateKey}-${project.slug}`}
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: duration.base, ease }}
                >
                    <ProjectCard project={project} heading={heading} />
                </m.li>
            ))}
        </ul>
    );
}
