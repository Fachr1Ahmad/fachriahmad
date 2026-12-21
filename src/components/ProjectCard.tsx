import { ArrowRight, ExternalLink, Github } from 'lucide-react';

import { Link } from '@/lib/inertia';
import type { ProjectCard as Project } from '@/types';

import { ProjectCover } from './ProjectCover';

// The title link is stretched over the whole card; repo/demo links sit above it.
type Props = {
    project: Project;
    /** h3 under a section's h2 on the home page; h2 when the grid sits right under the page's h1. */
    heading?: 'h2' | 'h3';
};

export function ProjectCard({ project, heading: Heading = 'h3' }: Props) {
    return (
        <article className="card relative flex h-full flex-col overflow-hidden transition-colors duration-200 hover:border-muted">
            <ProjectCover project={project} sizes="(min-width: 1024px) 360px, (min-width: 768px) 50vw, 100vw" />

            <div className="flex flex-1 flex-col border-t border-edge p-6">
                <p className="section-label">
                    {project.category}
                    {project.year && ` · ${project.year}`}
                </p>
                <Heading className="mt-2 text-large font-bold">
                    <Link href={`/projects/${project.slug}`} className="after:absolute after:inset-0">
                        {project.title}
                    </Link>
                </Heading>
                <p className="mt-2 text-small text-muted">{project.summary}</p>

                {project.tech_stack.length > 0 && (
                    <ul className="mt-4 flex flex-wrap gap-2" aria-label="Technologies">
                        {project.tech_stack.map((tech) => (
                            <li key={tech} className="tag">
                                {tech}
                            </li>
                        ))}
                    </ul>
                )}

                <div className="mt-auto flex flex-wrap items-center gap-x-6 pt-6">
                    <span aria-hidden className="inline-flex min-h-touch items-center gap-2 text-small font-bold text-fg">
                        Case study <ArrowRight size={20} />
                    </span>
                    {project.github_url && (
                        <a
                            href={project.github_url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-link relative z-10"
                        >
                            <Github size={20} aria-hidden /> Repo<span className="sr-only"> for {project.title}</span>
                        </a>
                    )}
                    {project.demo_url && (
                        <a
                            href={project.demo_url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-link relative z-10"
                        >
                            <ExternalLink size={20} aria-hidden /> Demo
                            <span className="sr-only"> of {project.title}</span>
                        </a>
                    )}
                </div>
            </div>
        </article>
    );
}
