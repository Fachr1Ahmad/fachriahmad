import { ArrowUpRight } from 'lucide-react';

import { Link } from '@/lib/inertia';
import type { ProjectCard as Project } from '@/types';

import { GithubIcon } from './BrandIcons';
import { ProjectCover } from './ProjectCover';

type Props = {
    project: Project;
    /** h3 under a section's h2 on the home page; h2 when the grid sits right under the page's h1. */
    heading?: 'h2' | 'h3';
    /** Spans both grid columns: image left, text right. */
    wide?: boolean;
};

// The title link is stretched over the whole card; Code/Live links sit above it with z-10.
export function ProjectCard({ project, heading: Heading = 'h3', wide = false }: Props) {
    return (
        <article
            className={`card group relative flex h-full flex-col overflow-hidden transition-colors duration-300 hover:border-dim ${wide ? 'md:flex-row' : ''}`}
        >
            <div
                className={`overflow-hidden border-b border-edge ${wide ? 'md:w-1/2 md:shrink-0 md:border-r md:border-b-0' : ''}`}
            >
                <ProjectCover project={project} sizes="(min-width: 768px) 600px, 100vw" />
            </div>

            <div className="flex flex-1 flex-col p-6 md:p-8">
                <p className="flex items-center gap-3 font-mono text-label tracking-label text-dim uppercase">
                    <span className="tag">{project.category}</span>
                    {project.year}
                </p>
                <Heading className="mt-6 text-title font-black tracking-tight text-balance uppercase">
                    <Link
                        href={`/projects/${project.slug}`}
                        className="after:absolute after:inset-0 after:rounded-card focus-visible:outline-none focus-visible:after:outline-2 focus-visible:after:outline-fg"
                    >
                        {project.title}
                    </Link>
                </Heading>
                <p className="mt-4 text-body text-muted">{project.summary}</p>

                {project.tech_stack.length > 0 && (
                    <ul className="mt-6 flex flex-wrap gap-2" aria-label="Technologies">
                        {project.tech_stack.map((tech) => (
                            <li key={tech} className="tag">
                                {tech}
                            </li>
                        ))}
                    </ul>
                )}

                <div className="mt-auto flex flex-wrap items-center gap-6 pt-6">
                    <span
                        aria-hidden
                        className="inline-flex items-center gap-2 font-mono text-label tracking-wide text-fg uppercase"
                    >
                        Case study
                        <ArrowUpRight
                            size={16}
                            className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 motion-reduce:transform-none"
                        />
                    </span>
                    {project.github_url && (
                        <a
                            href={project.github_url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-link relative z-10"
                        >
                            <GithubIcon size={16} aria-hidden /> Code
                            <span className="sr-only"> for {project.title}</span>
                        </a>
                    )}
                    {project.demo_url && (
                        <a
                            href={project.demo_url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-link relative z-10"
                        >
                            <ArrowUpRight size={16} aria-hidden /> Live
                            <span className="sr-only"> site of {project.title}</span>
                        </a>
                    )}
                </div>
            </div>
        </article>
    );
}
