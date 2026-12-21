'use client';

import { ArrowLeft, ArrowRight, ExternalLink, Github } from 'lucide-react';
import Image from 'next/image';

import { ProjectCover } from '@/components/ProjectCover';
import { Reveal } from '@/components/Reveal';
import { PublicLayout } from '@/layouts/PublicLayout';
import { Link } from '@/lib/inertia';
import type { ProjectDetail } from '@/types';

interface Props {
    project: ProjectDetail;
    next: { title: string; slug: string } | null;
}

// The body is markdown from the CMS. Writing it as "## Problem", "## Data", "## Process", "## Insight",
// "## Impact" gives the case-study layout: each H2 renders as a numbered-step label above its text.
export default function ProjectsShow({ project, next }: Props) {
    return (
        <PublicLayout>
            <article aria-labelledby="case-title" className="container-page pt-section-sm">
                <Link href="/projects" className="text-link text-muted">
                    <ArrowLeft size={20} aria-hidden /> All projects
                </Link>

                <header className="mt-8 grid grid-cols-1 items-start gap-gutter md:grid-cols-12">
                    <div className="md:col-span-8">
                        <p className="section-label">Case study · {project.category}</p>
                        <h1 id="case-title" className="section-title mt-4">
                            {project.title}
                            <span className="text-accent">.</span>
                        </h1>
                        <p className="mt-6 max-w-prose text-large text-muted">{project.subtitle ?? project.summary}</p>
                    </div>

                    <div className="card flex flex-col gap-4 p-6 md:col-span-4">
                        <dl className="grid grid-cols-1 gap-4">
                            {project.year && (
                                <div>
                                    <dt className="section-label">Year</dt>
                                    <dd className="mt-1">{project.year}</dd>
                                </div>
                            )}
                            {project.highlight && (
                                <div>
                                    <dt className="section-label">Highlight</dt>
                                    <dd className="mt-1 text-fg">{project.highlight}</dd>
                                </div>
                            )}
                            {project.tech_stack.length > 0 && (
                                <div>
                                    <dt className="section-label">Stack</dt>
                                    <dd className="mt-2">
                                        <ul className="flex flex-wrap gap-2">
                                            {project.tech_stack.map((tech) => (
                                                <li key={tech}>
                                                    <Link
                                                        href={`/projects?tech=${encodeURIComponent(tech)}`}
                                                        className="tag inline-block transition-colors duration-200 hover:border-muted hover:text-fg"
                                                    >
                                                        {tech}
                                                    </Link>
                                                </li>
                                            ))}
                                        </ul>
                                    </dd>
                                </div>
                            )}
                        </dl>
                        {(project.github_url || project.demo_url) && (
                            <div className="flex flex-wrap gap-x-6">
                                {project.github_url && (
                                    <a
                                        href={project.github_url}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="text-link"
                                    >
                                        <Github size={20} aria-hidden /> Repository
                                    </a>
                                )}
                                {project.demo_url && (
                                    <a href={project.demo_url} target="_blank" rel="noopener noreferrer" className="text-link">
                                        <ExternalLink size={20} aria-hidden /> Live demo
                                    </a>
                                )}
                            </div>
                        )}
                    </div>
                </header>

                <div className="card mt-12 overflow-hidden">
                    <ProjectCover project={project} sizes="(min-width: 1200px) 1072px, 100vw" preload />
                </div>

                <div className="prose-site mt-section-sm md:mt-section" dangerouslySetInnerHTML={{ __html: project.body_html }} />

                {project.gallery.length > 0 && (
                    <section aria-labelledby="gallery-title" className="mt-section-sm md:mt-section">
                        <h2 id="gallery-title" className="section-label">
                            Gallery
                        </h2>
                        <ul className="mt-6 grid grid-cols-1 gap-gutter md:grid-cols-2">
                            {project.gallery.map((image) => (
                                <Reveal as="li" key={image.url} className="card relative aspect-card overflow-hidden">
                                    <Image
                                        src={image.url}
                                        alt={image.alt}
                                        fill
                                        sizes="(min-width: 768px) 50vw, 100vw"
                                        className="object-cover object-top"
                                    />
                                </Reveal>
                            ))}
                        </ul>
                    </section>
                )}

                {next && (
                    <nav aria-label="Next project" className="mt-section-sm border-t border-edge pt-8 md:mt-section">
                        <p className="section-label">Next project</p>
                        <Link
                            href={`/projects/${next.slug}`}
                            className="mt-2 inline-flex min-h-touch items-center gap-4 text-title font-bold transition-colors duration-200 hover:text-accent"
                        >
                            {next.title} <ArrowRight size={20} aria-hidden />
                        </Link>
                    </nav>
                )}
            </article>
        </PublicLayout>
    );
}
