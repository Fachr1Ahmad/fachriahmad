'use client';

import { m } from 'framer-motion';
import { ArrowLeft, ArrowRight, ArrowUpRight } from 'lucide-react';
import Image from 'next/image';

import { GithubIcon } from '@/components/BrandIcons';
import { ProjectCover } from '@/components/ProjectCover';
import { Reveal } from '@/components/Reveal';
import { PublicLayout } from '@/layouts/PublicLayout';
import { Link } from '@/lib/inertia';
import { rise, stagger } from '@/lib/motion';
import type { ProjectDetail } from '@/types';

interface Props {
    project: ProjectDetail;
    next: { title: string; slug: string } | null;
}

// The body is markdown from the CMS. Writing it as "## Problem", "## Process", "## Result" gives the
// case-study layout: each H2 renders as a big uppercase step heading with a rule above it.
export default function ProjectsShow({ project, next }: Props) {
    return (
        <PublicLayout>
            <article aria-labelledby="case-title" className="pt-36 pb-section-sm md:pt-40 md:pb-section">
                <m.header className="container-page" variants={stagger} initial="hidden" animate="show">
                    <m.div variants={rise}>
                        <Link href="/projects" className="text-link">
                            <ArrowLeft size={16} aria-hidden /> All projects
                        </Link>
                    </m.div>
                    <m.p variants={rise} className="section-label mt-8">
                        § Case study — {project.category}
                        {project.year && ` · ${project.year}`}
                    </m.p>
                    <m.h1 variants={rise} id="case-title" className="section-title mt-6">
                        {project.title}
                    </m.h1>
                    <m.div variants={rise} className="rule mt-8" />
                    {(project.subtitle ?? project.summary) && (
                        <m.p variants={rise} className="mt-12 max-w-prose text-large text-muted">
                            {project.subtitle ?? project.summary}
                        </m.p>
                    )}

                    <m.dl
                        variants={rise}
                        className="mt-12 grid grid-cols-1 gap-gutter border-t border-edge pt-8 md:grid-cols-12"
                    >
                        {project.highlight && (
                            <div className="md:col-span-4">
                                <dt className="section-label">Highlight</dt>
                                <dd className="mt-2 text-body text-fg">{project.highlight}</dd>
                            </div>
                        )}
                        {project.tech_stack.length > 0 && (
                            <div className="md:col-span-5">
                                <dt className="section-label">Stack</dt>
                                <dd className="mt-3">
                                    <ul className="flex flex-wrap gap-2">
                                        {project.tech_stack.map((tech) => (
                                            <li key={tech}>
                                                <Link
                                                    href={`/projects?tech=${encodeURIComponent(tech)}`}
                                                    className="tag inline-flex min-h-touch transition-colors duration-300 hover:border-fg hover:text-fg"
                                                >
                                                    {tech}
                                                </Link>
                                            </li>
                                        ))}
                                    </ul>
                                </dd>
                            </div>
                        )}
                        {(project.github_url || project.demo_url) && (
                            <div className="md:col-span-3">
                                <dt className="section-label">Links</dt>
                                <dd className="mt-1 flex flex-wrap gap-x-6">
                                    {project.github_url && (
                                        <a
                                            href={project.github_url}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="text-link text-fg"
                                        >
                                            <GithubIcon size={16} aria-hidden /> Code
                                        </a>
                                    )}
                                    {project.demo_url && (
                                        <a
                                            href={project.demo_url}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="text-link text-fg"
                                        >
                                            <ArrowUpRight size={16} aria-hidden /> Live
                                        </a>
                                    )}
                                </dd>
                            </div>
                        )}
                    </m.dl>
                </m.header>

                {project.thumbnail && (
                    <div className="container-page mt-16">
                        <div className="group overflow-hidden rounded-card border border-edge">
                            <ProjectCover project={project} sizes="(min-width: 1328px) 1200px, 100vw" preload />
                        </div>
                    </div>
                )}

                <div className="container-page">
                    <div className="prose-site mt-section-sm" dangerouslySetInnerHTML={{ __html: project.body_html }} />

                    {project.gallery.length > 0 && (
                        <section aria-labelledby="gallery-title" className="mt-section-sm md:mt-section">
                            <h2 id="gallery-title" className="section-label">
                                Gallery
                            </h2>
                            <ul className="mt-6 grid grid-cols-1 gap-gutter md:grid-cols-2">
                                {project.gallery.map((image) => (
                                    <Reveal
                                        as="li"
                                        key={image.url}
                                        className="group relative aspect-card overflow-hidden rounded-card border border-edge"
                                    >
                                        <Image
                                            src={image.url}
                                            alt={image.alt}
                                            fill
                                            sizes="(min-width: 768px) 600px, 100vw"
                                            className="media-mono object-cover object-top"
                                        />
                                    </Reveal>
                                ))}
                            </ul>
                        </section>
                    )}

                    {next && (
                        <nav
                            aria-label="Next project"
                            className="mt-section-sm border-t border-edge pt-8 md:mt-section"
                        >
                            <Link href={`/projects/${next.slug}`} className="group flex flex-col gap-4">
                                <span className="section-label">Next project</span>
                                <span className="flex items-center justify-between gap-6 text-title font-black tracking-tight text-balance uppercase md:text-heading">
                                    {next.title}
                                    <ArrowRight
                                        size={32}
                                        aria-hidden
                                        className="shrink-0 transition-transform duration-300 group-hover:translate-x-2 motion-reduce:transform-none"
                                    />
                                </span>
                            </Link>
                        </nav>
                    )}
                </div>
            </article>
        </PublicLayout>
    );
}
