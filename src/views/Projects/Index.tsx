'use client';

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
        <div>
            <p className="section-label">{label}</p>
            <nav aria-label={`Filter by ${label.toLowerCase()}`} className="mt-3 flex flex-wrap gap-2">
                {children}
            </nav>
        </div>
    );
}

function Chip({ active, href, children }: { active: boolean; href: string; children: React.ReactNode }) {
    return (
        <Link
            href={href}
            preserveScroll
            aria-current={active ? 'true' : undefined}
            className={active ? 'btn-primary' : 'btn-ghost'}
        >
            {children}
        </Link>
    );
}

export default function ProjectsIndex({ projects, categories, techs, filters }: Props) {
    const filtered = Boolean(filters.category || filters.tech);

    return (
        <PublicLayout>
            <section aria-labelledby="projects-title" className="container-page pt-section-sm">
                <SectionHeader as="h1" id="projects-title" label="Work" title="Projects" />
                <p className="mt-6 max-w-prose text-large text-muted">
                    Data tools, full-stack sites and team builds — each with a short case study.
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

                <p className="mt-12 text-small text-muted" aria-live="polite">
                    {projects.length} {projects.length === 1 ? 'project' : 'projects'}
                    {filtered && (
                        <>
                            {' · '}
                            <Link href="/projects" preserveScroll className="font-bold text-fg underline">
                                Clear filters
                            </Link>
                        </>
                    )}
                </p>

                {projects.length > 0 ? (
                    <ProjectGrid projects={projects} animateKey={filterUrl(filters)} heading="h2" />
                ) : (
                    <div className="card mt-8 p-6">
                        <p className="text-large font-bold">Nothing here yet</p>
                        <p className="mt-2 text-muted">No project matches these filters.</p>
                    </div>
                )}
            </section>
        </PublicLayout>
    );
}
