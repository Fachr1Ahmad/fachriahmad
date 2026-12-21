import Image from 'next/image';

import { about } from '@/data/content';

import { Reveal } from './Reveal';
import { SectionHeader } from './SectionHeader';

// `lead`: the section opens the page (on /about), so it paints without the fade and the photo is preloaded.
export function About({ lead = false }: { lead?: boolean }) {
    const Wrap = lead ? 'div' : Reveal;

    return (
        <section id="about" aria-labelledby="about-title" className="container-page">
            <SectionHeader id="about-title" index="01" label="About" title="About" still={lead} />

            <div className="mt-12 grid grid-cols-1 items-start gap-gutter md:grid-cols-12">
                <Wrap className="max-w-xs md:col-span-5 md:max-w-none lg:col-span-4">
                    <Image
                        src={about.photo.src}
                        width={about.photo.width}
                        height={about.photo.height}
                        alt={about.photo.alt}
                        sizes="(min-width: 1024px) 360px, (min-width: 768px) 40vw, 320px"
                        preload={lead}
                        fetchPriority={lead ? 'high' : 'auto'}
                        className="card aspect-portrait w-full object-cover"
                    />
                </Wrap>

                <Wrap className="md:col-span-7 lg:col-start-6">
                    <div className="flex max-w-prose flex-col gap-4">
                        {about.bio.map((paragraph) => (
                            <p key={paragraph} className="text-muted">
                                <Lead text={paragraph} />
                            </p>
                        ))}
                    </div>

                    <dl className="mt-8 grid grid-cols-1 gap-x-gutter gap-y-4 border-t border-edge pt-8 md:grid-cols-2">
                        {about.facts.map((fact) => (
                            <div key={fact.label}>
                                <dt className="section-label">{fact.label}</dt>
                                <dd className="mt-1 text-fg">{fact.value}</dd>
                            </div>
                        ))}
                    </dl>
                </Wrap>
            </div>
        </section>
    );
}

// The opening sentence of each paragraph is the keyword line, so it gets full contrast.
function Lead({ text }: { text: string }) {
    const end = text.indexOf('. ') + 1;
    if (end === 0) return <span className="text-fg">{text}</span>;

    return (
        <>
            <strong className="font-bold text-fg">{text.slice(0, end)}</strong>
            {text.slice(end)}
        </>
    );
}
