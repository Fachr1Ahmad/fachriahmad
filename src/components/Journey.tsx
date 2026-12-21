'use client';

import { useScroll } from 'framer-motion';
import { useRef, useSyncExternalStore } from 'react';

import { journey } from '@/data/content';

import { JourneyMap } from './JourneyMap';
import { Reveal } from './Reveal';
import { SectionHeader } from './SectionHeader';

const DESKTOP = '(min-width: 768px)';

function subscribe(onChange: () => void) {
    const media = window.matchMedia(DESKTOP);
    media.addEventListener('change', onChange);
    return () => media.removeEventListener('change', onChange);
}

const useIsDesktop = () =>
    useSyncExternalStore(
        subscribe,
        () => window.matchMedia(DESKTOP).matches,
        () => true,
    );

export function Journey() {
    const timeline = useRef<HTMLOListElement>(null);
    const map = useRef<HTMLDivElement>(null);
    const desktop = useIsDesktop();

    // Desktop: the map is sticky, so the route follows the chapters being read.
    // Mobile: the map sits above the chapters, so the route draws as the map itself scrolls by.
    const byChapters = useScroll({ target: timeline, offset: ['start center', 'end center'] });
    const byMap = useScroll({ target: map, offset: ['start 0.85', 'start 0.15'] });
    const progress = desktop ? byChapters.scrollYProgress : byMap.scrollYProgress;

    return (
        <section id="journey" aria-labelledby="journey-title" className="container-page">
            <SectionHeader id="journey-title" index="02" label="Journey" title="Journey" />
            <Reveal>
                <p className="mt-6 max-w-prose text-title font-bold">{journey.hook}</p>
            </Reveal>

            <div className="mt-12 grid grid-cols-1 items-start gap-gutter md:grid-cols-12">
                <ol ref={timeline} className="border-l border-edge md:col-span-7">
                    {journey.chapters.map((chapter, i) => (
                        <Reveal as="li" key={chapter.title} className="relative pb-12 pl-8 last:pb-0">
                            <span
                                aria-hidden
                                className="absolute top-1 -left-1.5 size-3 rounded-full border border-muted bg-bg"
                            />
                            <p className="section-label">
                                {String(i + 1).padStart(2, '0')} · {chapter.years} · {chapter.city}
                            </p>
                            <h3 className="mt-2 text-title font-bold">{chapter.title}</h3>
                            <p className="mt-4 max-w-prose text-muted">{chapter.story}</p>
                            <div className="card mt-6 max-w-prose p-4">
                                <p className="font-mono text-label font-medium tracking-label text-accent uppercase">
                                    Lesson
                                </p>
                                <p className="mt-1 text-fg">{chapter.lesson}</p>
                            </div>
                        </Reveal>
                    ))}
                </ol>

                <div ref={map} className="order-first md:sticky md:top-sticky md:order-none md:col-span-5">
                    <JourneyMap progress={progress} />
                </div>
            </div>
        </section>
    );
}
