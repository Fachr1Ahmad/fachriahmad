'use client';

import { m } from 'framer-motion';
import { Award, Landmark, Trophy, type LucideIcon } from 'lucide-react';

import { awards, type AwardIcon } from '@/data/content';
import { fadeUp, stagger } from '@/lib/motion';

import { Section } from './Section';

const icons: Record<AwardIcon, LucideIcon> = { grant: Landmark, trophy: Trophy, award: Award };

export function Awards() {
    return (
        <Section section="awards">
            <m.ul
                variants={stagger}
                initial="hidden"
                whileInView="show"
                viewport={{ once: true, margin: '0px 0px -80px 0px' }}
                className="border-b border-edge"
            >
                {awards.map((award) => {
                    const Icon = icons[award.icon];
                    return (
                        <m.li
                            key={award.title}
                            variants={fadeUp}
                            className="grid grid-cols-[auto_1fr] items-start gap-x-6 gap-y-4 border-t border-edge py-8 md:grid-cols-12 md:items-center md:gap-gutter"
                        >
                            <span className="inline-flex size-14 items-center justify-center rounded-full border border-edge text-muted md:col-span-1">
                                <Icon size={22} strokeWidth={1.75} aria-hidden />
                            </span>
                            <div className="min-w-0 md:col-span-7">
                                <h3 className="text-large font-black tracking-tight uppercase md:text-title">
                                    {award.title}
                                </h3>
                                <p className="mt-2 font-mono text-small tracking-wide text-dim uppercase">
                                    {award.issuer}
                                </p>
                            </div>
                            <div className="col-start-2 flex items-center justify-between gap-4 md:col-span-4 md:col-start-auto">
                                {award.amount ? <span className="badge-accent">{award.amount}</span> : <span />}
                                <span className="font-mono text-small text-muted">{award.year}</span>
                            </div>
                        </m.li>
                    );
                })}
            </m.ul>
        </Section>
    );
}
