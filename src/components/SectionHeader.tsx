import { sectionNumber, sections, type SectionKey } from '@/data/content';

import { Reveal } from './Reveal';

type Props = {
    id: string;
    /** "§ 01 — About" style label; pass the text after "§ ". */
    label: string;
    /** First word in full colour, second word ghosted. */
    title: readonly [string, string];
    as?: 'h1' | 'h2';
    /** Render without the scroll fade: content that opens a page must paint before hydration. */
    still?: boolean;
    className?: string;
};

/** Section label, giant two-word title with the second word ghosted, and the short white rule. */
export function SectionHeader({ id, label, title, as: Heading = 'h2', still = Heading === 'h1', className }: Props) {
    const Wrap = still ? 'div' : Reveal;
    const [first, ghost] = title;

    return (
        <Wrap className={className}>
            <p className="section-label">§ {label}</p>
            <Heading id={id} className="section-title mt-6">
                <span className="sr-only">
                    {first} {ghost}
                </span>
                <span aria-hidden>
                    {first} <span data-ghost={ghost} className="ghost-word" />
                </span>
            </Heading>
            <div className="rule mt-8" />
        </Wrap>
    );
}

/** The heading of a numbered home page section. */
export function HomeSectionHeader({ section }: { section: SectionKey }) {
    const { id, label, title } = sections[section];
    return (
        <SectionHeader
            id={`${id}-title`}
            label={`${sectionNumber(section)} — ${label}`}
            title={title}
            className="mb-12 md:mb-16"
        />
    );
}
