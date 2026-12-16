'use client';

import { Link } from '@/lib/inertia';
import { ArrowRight, ArrowUpRight, Github } from 'lucide-react';
import type { ProjectCard } from '@/types';
import { MaskHeading, Reveal } from './Reveal';

export function ProjectCardView({ project, index }: { project: ProjectCard; index: number }) {
    const external = project.demo_url ?? project.github_url;
    const href = `/projects/${project.slug}`;

    return (
        <div className="group">
            <div
                className={`card-hard card-hard-hover relative aspect-[4/5] overflow-hidden rounded-lg ${
                    project.thumbnail ? 'bg-grey' : index % 2 ? 'bg-hot' : 'bg-night'
                }`}
            >
                <Link href={href} aria-label={`Read the case study: ${project.title}`} className="absolute inset-0">
                    {project.thumbnail ? (
                        <img
                            src={project.thumbnail.url}
                            alt={project.thumbnail.alt || `Screenshot of ${project.title}`}
                            loading="lazy"
                            className="h-full w-full object-cover object-top transition-transform duration-1000 [transition-timing-function:cubic-bezier(0.16,1,0.3,1)] group-hover:scale-105"
                        />
                    ) : (
                        <span
                            aria-hidden
                            className="caps absolute inset-0 grid place-items-center px-4 text-center text-[clamp(2rem,3.4vw,3rem)] leading-[0.95] text-white transition-transform duration-1000 [transition-timing-function:cubic-bezier(0.16,1,0.3,1)] group-hover:scale-105"
                        >
                            {project.cover_label ?? project.category}
                        </span>
                    )}
                </Link>
                {external && (
                    <a
                        href={external}
                        target="_blank"
                        rel="noreferrer"
                        aria-label={`${project.demo_url ? 'Open the live demo of' : 'View the code of'} ${project.title}`}
                        className="absolute top-3 right-3 grid size-10 place-items-center rounded-full border-2 border-night bg-white text-night transition-colors hover:bg-hot hover:text-white"
                    >
                        {project.demo_url ? <ArrowUpRight size={18} /> : <Github size={18} />}
                    </a>
                )}
            </div>

            <h3 className="mt-3.5 font-semibold">
                <Link href={href} className="hover:text-hot">
                    {project.title}
                </Link>
            </h3>
            {project.subtitle && <p className="text-mid">{project.subtitle}</p>}
            <p className="mt-2 line-clamp-3 text-[0.9375rem] text-mid">{project.summary}</p>
            <p className="mt-3 flex flex-wrap items-baseline gap-x-2 text-[0.9375rem]">
                {project.year && <span className="font-semibold tabular-nums">{project.year}</span>}
                <span className="text-mid">{project.tech_stack.join(' · ')}</span>
            </p>
            {project.highlight && (
                <p className="mt-3 border-t-[3px] border-ink pt-2 text-[0.9375rem] font-semibold">
                    {project.highlight}
                </p>
            )}
        </div>
    );
}

export function Projects({ projects }: { projects: ProjectCard[] }) {
    return (
        <section id="projects" aria-labelledby="projects-title" className="gutter relative bg-paper section-t">
            <div className="flex flex-wrap items-end justify-between gap-6">
                <div>
                    <MaskHeading id="projects-title" lines={['Selected Work']} className="caps text-h2" />
                    <Reveal delay={0.1}>
                        <p className="text-lead mt-5 max-w-[30rem] text-mid">
                            Internal data tools, full-stack sites for schools and businesses, and team builds from
                            university.
                        </p>
                    </Reveal>
                </div>
                <Link href="/projects" className="pill pill-outline">
                    All projects <ArrowRight size={16} />
                </Link>
            </div>

            <ul className="mt-12 grid gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-4">
                {projects.map((project, i) => (
                    <li key={project.slug}>
                        <Reveal delay={(i % 4) * 0.06}>
                            <ProjectCardView project={project} index={i} />
                        </Reveal>
                    </li>
                ))}
            </ul>
        </section>
    );
}
