import Image from 'next/image';

import { about } from '@/data/content';

import { Emphasis } from './Emphasis';
import { Reveal } from './Reveal';
import { Section } from './Section';

export function About() {
    return (
        <Section section="about">
            <AboutBody />
        </Section>
    );
}

/**
 * Photo + bio; also opens the /about page. There it is `lead`: above the fold, so it renders without the
 * scroll fade and preloads the photo (a fade would delay the largest paint).
 */
export function AboutBody({ lead = false }: { lead?: boolean }) {
    const { photo } = about;
    const Wrap = lead ? 'div' : Reveal;
    return (
        <div className="grid grid-cols-1 items-start gap-10 md:gap-gutter lg:grid-cols-12">
            <Wrap className="w-full max-w-[486px] lg:col-span-5">
                <figure className="group relative overflow-hidden rounded-card border border-edge">
                    <Image
                        src={photo.src}
                        width={photo.width}
                        height={photo.height}
                        alt={photo.alt}
                        sizes="(min-width: 768px) 438px, 100vw"
                        preload={lead}
                        className="media-mono aspect-portrait w-full object-cover"
                    />
                    <figcaption className="absolute right-4 bottom-4 left-4 flex">
                        <span className="rounded-full bg-bg/90 px-4 py-2 font-mono text-label tracking-wide text-fg uppercase backdrop-blur">
                            {about.caption}
                        </span>
                    </figcaption>
                </figure>
            </Wrap>

            <Wrap className="lg:col-span-7 lg:pl-12">
                <div className="space-y-6 text-large text-muted">
                    {about.bio.map((paragraph) => (
                        <p key={paragraph}>
                            <Emphasis text={paragraph} />
                        </p>
                    ))}
                </div>

                <blockquote className="mt-12 border-l-2 border-fg pl-6 text-title font-bold text-fg">
                    “{about.quote}”
                </blockquote>

                <dl className="mt-12 grid grid-cols-1 gap-6 border-t border-edge pt-8 md:grid-cols-3">
                    {about.facts.map((fact) => (
                        <div key={fact.label}>
                            <dt className="section-label">{fact.label}</dt>
                            <dd className="mt-2 text-body text-fg">{fact.value}</dd>
                        </div>
                    ))}
                </dl>
            </Wrap>
        </div>
    );
}
