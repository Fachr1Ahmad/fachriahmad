'use client';

import { m } from 'framer-motion';
import { ArrowRight, FileText } from 'lucide-react';
import Image from 'next/image';

import { profile, sections } from '@/data/content';
import { rise, stagger } from '@/lib/motion';

import { GithubIcon, LinkedinIcon } from './BrandIcons';

export function Hero() {
    const { photo, links } = profile;

    return (
        <section id="top" aria-labelledby="hero-title" className="relative overflow-hidden">
            <Backdrop />

            <m.div
                className="container-page relative flex min-h-svh flex-col items-center pt-28 pb-8 text-center lg:pt-36"
                variants={stagger}
                initial="hidden"
                animate="show"
            >
                <m.div variants={rise} className="relative">
                    <h1
                        id="hero-title"
                        className="absolute -top-5 left-1/2 z-10 -translate-x-1/2 rounded-full bg-invert px-5 py-2.5 text-small font-bold tracking-wide whitespace-nowrap text-invert-fg uppercase"
                    >
                        {profile.name}
                        <span className="sr-only"> — {profile.role}</span>
                    </h1>
                    <div className="group h-[232px] w-[160px] overflow-hidden rounded-full border border-edge-strong bg-surface md:h-[340px] md:w-[236px]">
                        <Image
                            src={photo.src}
                            width={photo.width}
                            height={photo.height}
                            alt={photo.alt}
                            sizes="(min-width: 768px) 236px, 160px"
                            preload
                            fetchPriority="high"
                            className="media-mono size-full object-cover"
                        />
                    </div>
                </m.div>

                <m.ul variants={rise} aria-label="Highlights" className="mt-8 flex flex-wrap justify-center gap-2 md:gap-3">
                    {profile.badges.map((badge) => (
                        <li key={badge} className="tag">
                            {badge}
                        </li>
                    ))}
                </m.ul>

                <m.p variants={rise} className="mt-6 max-w-[34ch] text-large text-balance text-muted md:max-w-[52ch]">
                    {profile.summary}
                </m.p>

                <m.div variants={rise} className="mt-8 flex flex-wrap items-center justify-center gap-3">
                    <a href={`#${sections.work.id}`} className="btn-primary group/cta px-6 sm:px-8">
                        See projects
                        <ArrowRight
                            size={18}
                            aria-hidden
                            className="transition-transform duration-300 group-hover/cta:translate-x-1 motion-reduce:group-hover/cta:translate-x-0"
                        />
                    </a>
                    <div className="flex gap-3">
                        <a
                            href={links.github}
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label="GitHub profile"
                            className="icon-btn"
                        >
                            <GithubIcon size={20} aria-hidden />
                        </a>
                        <a
                            href={links.linkedin}
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label="LinkedIn profile"
                            className="icon-btn"
                        >
                            <LinkedinIcon size={20} aria-hidden />
                        </a>
                        {links.cv && (
                            <a href={links.cv} download aria-label="Download CV (PDF)" className="icon-btn">
                                <FileText size={20} aria-hidden />
                            </a>
                        )}
                    </div>
                </m.div>

                <m.a
                    variants={rise}
                    href={`#${sections.about.id}`}
                    className="mt-auto hidden min-h-touch flex-col md:flex items-center gap-4 pt-10 font-mono text-label tracking-label text-dim uppercase transition-colors duration-300 hover:text-fg"
                >
                    Scroll to explore
                    <span aria-hidden className="h-12 w-px bg-edge-strong" />
                </m.a>
            </m.div>
        </section>
    );
}

// The name drifts slowly behind the photo. Two copies make the loop seamless (drift moves -50%).
function Backdrop() {
    const text = `${profile.name} — `.repeat(2);
    return (
        <div
            aria-hidden
            className="pointer-events-none absolute inset-x-0 top-[34%] -translate-y-1/2 overflow-hidden select-none"
        >
            <div className="flex w-max animate-drift motion-reduce:animate-none">
                {[text, text].map((copy, i) => (
                    <span
                        key={i}
                        className="pr-[0.3em] text-backdrop font-black tracking-display whitespace-pre text-hero-name uppercase"
                    >
                        {copy}
                    </span>
                ))}
            </div>
        </div>
    );
}
