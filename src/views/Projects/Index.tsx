'use client';

import { ChevronDown } from 'lucide-react';

import { ProjectGrid } from '@/components/Projects';
import { SectionHeader } from '@/components/SectionHeader';
import { PublicLayout } from '@/layouts/PublicLayout';
import { Link } from '@/lib/inertia';
import type { ProjectCard } from '@/types';

interface Filters {
    category: string | null;
    tech: string | null;
}

interface Props {
    projects: ProjectCard[];
    categories: string[];
    techs: string[];
    filters: Filters;
}

function filterUrl(filters: Filters) {
    const params = new URLSearchParams();
    if (filters.category) params.set('category', filters.category);
    if (filters.tech) params.set('tech', filters.tech);
    const query = params.toString();
    return query ? `/projects?${query}` : '/projects';
}

const same = (a: string | null, b: string) => a?.toLowerCase() === b.toLowerCase();

function FilterRow({ label, children }: { label: string; children: React.ReactNode }) {
    return (
        <div className="grid grid-cols-1 items-start gap-4 md:grid-cols-12 md:gap-gutter">
            <p className="section-label md:col-span-3 md:pt-4">{label}</p>
            <nav aria-label={`Filter by ${label.toLowerCase()}`} className="flex flex-wrap gap-3 md:col-span-9">
                {children}
            </nav>
        </div>
    );
}

function Chip({ active, href, children }: { active: boolean; href: string; children: React.ReactNode }) {
    return (
        <Link href={href} preserveScroll aria-current={active ? 'true' : undefined} className="btn-ghost">
            {children}
        </Link>
    );
}

export default function ProjectsIndex({ projects, categories, techs, filters }: Props) {
    const filtered = Boolean(filters.category || filters.tech);

    return (
        <PublicLayout>
            <section
                aria-labelledby="projects-title"
                className="container-page pt-36 pb-section-sm md:pt-40 md:pb-section"
            >
                <SectionHeader as="h1" id="projects-title" label="Work — All projects" title={['All', 'Projects.']} />
                <p className="mt-12 max-w-prose text-large text-muted">
                    Data tools, full-stack sites and team builds, each with a short case study.
                </p>

                <div className="mt-12 flex flex-col gap-6 border-t border-edge pt-8">
                    <FilterRow label="Category">
                        <Chip active={!filters.category} href={filterUrl({ ...filters, category: null })}>
                            All
                        </Chip>
                        {categories.map((category) => (
                            <Chip
                                key={category}
                                active={same(filters.category, category)}
                                href={filterUrl({ ...filters, category })}
                            >
                                {category}
                            </Chip>
                        ))}
                    </FilterRow>
                    {/* Closed by default: the full tech list would push the projects off the first screen. */}
                    <details open={Boolean(filters.tech)} className="group/tech">
                        <summary className="text-link cursor-pointer list-none [&::-webkit-details-marker]:hidden">
                            Filter by tech stack
                            <ChevronDown
                                size={16}
                                aria-hidden
                                className="transition-transform duration-300 group-open/tech:rotate-180 motion-reduce:transition-none"
                            />
                        </summary>
                        <div className="mt-4">
                            <FilterRow label="Tech stack">
                                <Chip active={!filters.tech} href={filterUrl({ ...filters, tech: null })}>
                                    Any
                                </Chip>
                                {techs.map((tech) => (
                                    <Chip key={tech} active={same(filters.tech, tech)} href={filterUrl({ ...filters, tech })}>
                                        {tech}
                                    </Chip>
                                ))}
                            </FilterRow>
                        </div>
                    </details>
                </div>

                <p className="section-label mt-12 mb-8" aria-live="polite">
                    {projects.length} {projects.length === 1 ? 'project' : 'projects'}
                    {filtered && (
                        <>
                            {' · '}
                            <Link href="/projects" preserveScroll className="text-fg underline underline-offset-4">
                                Clear filters
                            </Link>
                        </>
                    )}
                </p>

                {projects.length > 0 ? (
                    <ProjectGrid projects={projects} heading="h2" />
                ) : (
                    <div className="card p-6 md:p-8">
                        <p className="text-title font-black uppercase">Nothing here yet</p>
                        <p className="mt-2 text-muted">No project matches these filters.</p>
                    </div>
                )}
            </section>
        </PublicLayout>
    );
}
