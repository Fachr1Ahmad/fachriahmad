'use client';

import { Link } from '@/lib/inertia';
import { ArrowLeft, ArrowUpRight, Github } from 'lucide-react';
import { MaskHeading, Reveal } from '@/components/Reveal';
import { PublicLayout } from '@/layouts/PublicLayout';
import type { ProjectDetail } from '@/types';

export default function ProjectsShow({ project }: { project: ProjectDetail }) {
    return (
        <PublicLayout>
            <article className="gutter pt-28 pb-[var(--section)] md:pt-36">
                <Link href="/projects" className="eyebrow text-mid hover:text-ink">
                    <ArrowLeft size={16} /> All projects
                </Link>

                <header className="mt-6 grid gap-8 lg:grid-cols-[7fr_5fr] lg:items-end">
                    <div>
                        <p className="eyebrow text-hot">
                            {project.category}
                            {project.year && <span className="text-mid">· {project.year}</span>}
                        </p>
                        <MaskHeading as="h1" lines={[project.title]} className="caps text-h2 mt-3" />
                        {project.subtitle && <p className="text-lead mt-4 text-mid">{project.subtitle}</p>}
                    </div>
                    <div className="flex flex-wrap gap-3 lg:justify-end">
                        {project.demo_url && (
                            <a
                                href={project.demo_url}
                                target="_blank"
                                rel="noreferrer"
                                className="pill bg-hot text-white"
                            >
                                Live demo <ArrowUpRight size={16} />
                            </a>
                        )}
                        {project.github_url && (
                            <a href={project.github_url} target="_blank" rel="noreferrer" className="pill pill-outline">
                                <Github size={16} /> Source code
                            </a>
                        )}
                    </div>
                </header>

                <Reveal className="mt-10">
                    {project.thumbnail ? (
                        <img
                            src={project.thumbnail.url}
                            alt={project.thumbnail.alt || `Screenshot of ${project.title}`}
                            className="card-hard aspect-[16/9] w-full rounded-lg object-cover object-top"
                        />
                    ) : (
                        <div className="card-hard grid aspect-[16/7] place-items-center rounded-lg bg-night">
                            <span aria-hidden className="caps text-display text-white">
                                {project.cover_label ?? project.category}
                            </span>
                        </div>
                    )}
                </Reveal>

                <div className="mt-14 grid gap-12 lg:grid-cols-[7fr_4fr] lg:gap-16">
                    <div
                        className="rich-text text-lead max-w-[42rem] text-mid"
                        dangerouslySetInnerHTML={{ __html: project.body_html }}
                    />

                    <aside className="space-y-6 lg:sticky lg:top-28 lg:self-start">
                        {project.highlight && (
                            <div className="card-hard rounded-lg bg-hot p-6 text-white [--hard:var(--color-ink)]">
                                <p className="eyebrow text-white/80">Highlight</p>
                                <p className="mt-2 text-[1.125rem] font-semibold">{project.highlight}</p>
                            </div>
                        )}
                        <div className="card-hard rounded-lg p-6">
                            <p className="eyebrow text-mid">Built with</p>
                            <ul className="mt-3 flex flex-wrap gap-2">
                                {project.tech_stack.map((tech) => (
                                    <li key={tech}>
                                        <Link
                                            href={`/projects?tech=${encodeURIComponent(tech)}`}
                                            className="inline-flex h-8 items-center rounded-full border-2 border-ink px-3 text-[0.8125rem] font-semibold hover:bg-grey"
                                        >
                                            {tech}
                                        </Link>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    </aside>
                </div>

                {project.gallery.length > 0 && (
                    <section aria-labelledby="gallery-title" className="mt-20">
                        <h2 id="gallery-title" className="caps text-h3">
                            Gallery
                        </h2>
                        <ul className="mt-6 grid gap-6 sm:grid-cols-2">
                            {project.gallery.map((image) => (
                                <li key={image.url}>
                                    <img
                                        src={image.url}
                                        alt={image.alt}
                                        loading="lazy"
                                        className="card-hard aspect-[4/3] w-full rounded-lg object-cover object-top"
                                    />
                                </li>
                            ))}
                        </ul>
                    </section>
                )}
            </article>
        </PublicLayout>
    );
}
