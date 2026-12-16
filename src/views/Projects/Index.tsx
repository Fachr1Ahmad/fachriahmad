'use client';

import { Link } from '@/lib/inertia';
import { ProjectCardView } from '@/components/Projects';
import { MaskHeading, Reveal } from '@/components/Reveal';
import { PublicLayout } from '@/layouts/PublicLayout';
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

function Chip({ active, href, children }: { active: boolean; href: string; children: React.ReactNode }) {
    return (
        <Link
            href={href}
            preserveScroll
            aria-current={active ? 'true' : undefined}
            className={`inline-flex h-9 items-center rounded-full border-2 border-ink px-3.5 text-[0.875rem] font-semibold transition-colors ${
                active ? 'bg-ink text-paper shadow-[3px_3px_0_0_var(--color-hot)]' : 'hover:bg-grey'
            }`}
        >
            {children}
        </Link>
    );
}

export default function ProjectsIndex({ projects, categories, techs, filters }: Props) {
    const filtered = Boolean(filters.category || filters.tech);

    return (
        <PublicLayout>
            <section className="gutter pt-32 pb-[var(--section)] md:pt-40">
                <MaskHeading as="h1" lines={['All', 'Projects']} className="caps text-display" />
                <Reveal delay={0.1}>
                    <p className="text-lead mt-6 max-w-[34rem] text-mid">
                        Data tools, full-stack sites and team builds — each with a short case study. Filter by category
                        or by the tech behind it.
                    </p>
                </Reveal>

                <div className="mt-10 space-y-5 border-t-[3px] border-ink pt-6">
                    <div>
                        <p className="eyebrow mb-3 text-mid">Category</p>
                        <nav aria-label="Filter by category" className="flex flex-wrap gap-2">
                            <Chip active={!filters.category} href={filterUrl({ ...filters, category: null })}>
                                All
                            </Chip>
                            {categories.map((category) => (
                                <Chip
                                    key={category}
                                    active={filters.category?.toLowerCase() === category.toLowerCase()}
                                    href={filterUrl({ ...filters, category })}
                                >
                                    {category}
                                </Chip>
                            ))}
                        </nav>
                    </div>
                    <div>
                        <p className="eyebrow mb-3 text-mid">Tech stack</p>
                        <nav aria-label="Filter by tech stack" className="flex flex-wrap gap-2">
                            <Chip active={!filters.tech} href={filterUrl({ ...filters, tech: null })}>
                                Any
                            </Chip>
                            {techs.map((tech) => (
                                <Chip
                                    key={tech}
                                    active={filters.tech?.toLowerCase() === tech.toLowerCase()}
                                    href={filterUrl({ ...filters, tech })}
                                >
                                    {tech}
                                </Chip>
                            ))}
                        </nav>
                    </div>
                </div>

                <p className="mt-10 text-[0.9375rem] text-mid" aria-live="polite">
                    {projects.length} {projects.length === 1 ? 'project' : 'projects'}
                    {filtered && (
                        <>
                            {' · '}
                            <Link href="/projects" preserveScroll className="font-semibold text-ink underline">
                                Clear filters
                            </Link>
                        </>
                    )}
                </p>

                {projects.length > 0 ? (
                    <ul className="mt-6 grid gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-4">
                        {projects.map((project, i) => (
                            <li key={project.slug}>
                                <ProjectCardView project={project} index={i} />
                            </li>
                        ))}
                    </ul>
                ) : (
                    <div className="card-hard mt-6 rounded-lg p-8">
                        <p className="caps text-h3">Nothing here yet</p>
                        <p className="mt-2 text-mid">No project matches these filters.</p>
                    </div>
                )}
            </section>
        </PublicLayout>
    );
}
