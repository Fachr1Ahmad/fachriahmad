'use client';

import { m } from 'framer-motion';
import { ArrowRight, FileDown, Github, Linkedin } from 'lucide-react';
import Image from 'next/image';

import { profile } from '@/data/content';
import { fadeUp, stagger } from '@/lib/motion';

const socials = [
    { label: 'GitHub profile', href: profile.links.github, Icon: Github },
    { label: 'LinkedIn profile', href: profile.links.linkedin, Icon: Linkedin },
];

export function Hero() {
    return (
        <section id="top" aria-labelledby="hero-title" className="container-page pt-section-sm">
            <div className="grid grid-cols-1 items-start gap-gutter md:grid-cols-12">
                <m.div className="md:col-span-7 lg:col-span-8" variants={stagger} initial="hidden" animate="show">
                    <m.div variants={fadeUp}>
                        <h1 id="hero-title" className="section-title">
                            {profile.name}
                            <span className="text-accent">.</span>
                        </h1>
                        <p className="mt-6 max-w-prose text-large text-muted">{profile.headline}</p>
                    </m.div>

                    <m.ul variants={fadeUp} className="mt-8 flex flex-wrap gap-2" aria-label="Highlights">
                        {profile.badges.map((badge, i) => (
                            <li key={badge} className="badge">
                                {i === 0 && <span aria-hidden className="size-2 rounded-full bg-accent" />}
                                {badge}
                            </li>
                        ))}
                    </m.ul>

                    <m.div variants={fadeUp} className="mt-12 flex flex-wrap items-center gap-4">
                        <a href="#projects" className="btn-primary">
                            See Projects <ArrowRight size={20} aria-hidden />
                        </a>
                        <ul className="flex items-center gap-2" aria-label="Links">
                            {socials.map(({ label, href, Icon }) => (
                                <li key={label}>
                                    <a
                                        href={href}
                                        aria-label={label}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="icon-btn"
                                    >
                                        <Icon size={20} aria-hidden />
                                    </a>
                                </li>
                            ))}
                            {profile.links.cv && (
                                <li>
                                    <a href={profile.links.cv} download aria-label="Download CV (PDF)" className="icon-btn">
                                        <FileDown size={20} aria-hidden />
                                    </a>
                                </li>
                            )}
                        </ul>
                    </m.div>
                </m.div>

                {/* Not animated: the photo is the LCP element and must paint immediately. */}
                <figure className="max-w-xs md:col-span-5 md:max-w-none lg:col-span-4">
                    <Image
                        src={profile.photo.src}
                        width={profile.photo.width}
                        height={profile.photo.height}
                        alt={profile.photo.alt}
                        sizes="(min-width: 1024px) 360px, (min-width: 768px) 40vw, 320px"
                        preload
                        fetchPriority="high"
                        className="card aspect-portrait w-full object-cover"
                    />
                </figure>
            </div>
        </section>
    );
}
