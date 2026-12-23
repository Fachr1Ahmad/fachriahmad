import type { ReactNode } from 'react';

import { sections, type SectionKey } from '@/data/content';

import { HomeSectionHeader } from './SectionHeader';

type Props = {
    section: SectionKey;
    tone?: 'base' | 'alt';
    children: ReactNode;
};

// Every home section shares one container, padding and heading, so their left edges line up.
export function Section({ section, tone = 'base', children }: Props) {
    const { id } = sections[section];
    return (
        <section id={id} aria-labelledby={`${id}-title`} className={`section ${tone === 'alt' ? 'bg-bg-alt [--tone:var(--color-bg-alt)]' : ''}`}>
            <div className="container-page">
                <HomeSectionHeader section={section} />
                {children}
            </div>
        </section>
    );
}
