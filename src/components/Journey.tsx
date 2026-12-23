import type { ReactNode } from 'react';

import { journey } from '@/data/content';

import { Reveal } from './Reveal';
import { Section } from './Section';

export function Journey() {
    const { next } = journey;
    return (
        <Section section="journey">
            <ol>
                {journey.items.map((item) => (
                    <TimelineEntry
                        key={item.role + item.organization}
                        period={item.period}
                        badge={<span className="tag">{item.category}</span>}
                        title={item.role}
                        meta={`${item.organization} · ${item.location}`}
                    >
                        <ul className="mt-6 space-y-3 text-body text-muted">
                            {item.points.map((point) => (
                                <li key={point} className="flex gap-3">
                                    <span aria-hidden className="mt-[11px] h-px w-3 shrink-0 bg-dim" />
                                    {point}
                                </li>
                            ))}
                        </ul>
                    </TimelineEntry>
                ))}

                <Reveal as="li" className="relative pl-9 md:pl-12">
                    {/* Hollow dot, no line below: this chapter has not started yet. */}
                    <span
                        aria-hidden
                        className="absolute top-2 left-0 size-[15px] rounded-full border-2 border-dashed border-dim bg-[var(--tone,var(--color-bg))]"
                    />
                    <div className="grid grid-cols-1 items-start gap-gutter md:grid-cols-12">
                        <div className="flex flex-wrap items-center gap-3 md:col-span-3 md:flex-col md:items-start">
                            <p className="font-mono text-small text-muted">{next.period}</p>
                            <span className="badge-accent">Upcoming</span>
                        </div>
                        <div className="rounded-card border border-dashed border-edge-strong p-6 md:col-span-9 md:p-8">
                            <h3 className="text-title font-black tracking-tight uppercase md:text-heading">{next.title}</h3>
                            <p className="mt-4 text-body text-muted">{next.text}</p>
                        </div>
                    </div>
                </Reveal>
            </ol>
        </Section>
    );
}

type EntryProps = {
    period: string;
    badge?: ReactNode;
    title: string;
    meta: string;
    children: ReactNode;
};

/** One timeline row: dot, line down to the next dot, period on the left, details on the right. */
export function TimelineEntry({ period, badge, title, meta, children }: EntryProps) {
    return (
        <Reveal as="li" className="group/entry relative pb-12 pl-9 last:pb-0 md:pb-16 md:pl-12">
            <span aria-hidden className="absolute top-2 bottom-0 left-[7px] w-px bg-edge-strong group-last/entry:hidden" />
            <span aria-hidden className="absolute top-2 left-0 size-[15px] rounded-full border-2 border-fg bg-[var(--tone,var(--color-bg))]" />
            <div className="grid grid-cols-1 items-start gap-gutter md:grid-cols-12">
                <div className="flex flex-wrap items-center gap-3 md:col-span-3 md:flex-col md:items-start">
                    <p className="font-mono text-small text-muted">{period}</p>
                    {badge}
                </div>
                <div className="md:col-span-9">
                    <h3 className="text-title font-black tracking-tight uppercase">{title}</h3>
                    <p className="mt-2 font-mono text-small tracking-wide text-dim uppercase">{meta}</p>
                    {children}
                </div>
            </div>
        </Reveal>
    );
}
