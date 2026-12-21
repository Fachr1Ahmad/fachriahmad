import { Reveal } from './Reveal';

type Props = {
    id: string;
    index?: string;
    label: string;
    title: string;
    as?: 'h1' | 'h2';
    /** Render without the scroll fade: content that opens a page must paint before hydration. */
    still?: boolean;
};

export function SectionHeader({ id, index, label, title, as: Heading = 'h2', still = Heading === 'h1' }: Props) {
    const Wrap = still ? 'div' : Reveal;

    return (
        <Wrap>
            <p className="section-label">{index ? `${index} — ${label}` : label}</p>
            <Heading id={id} className="section-title mt-4">
                {title}
                <span className="text-accent">.</span>
            </Heading>
        </Wrap>
    );
}
