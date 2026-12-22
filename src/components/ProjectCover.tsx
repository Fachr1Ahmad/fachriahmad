import Image from 'next/image';

import type { ProjectCard } from '@/types';

type Props = {
    project: ProjectCard;
    sizes: string;
    preload?: boolean;
};

/** The project's thumbnail at 16:10 in grayscale (colour on hover), or a typographic cover when it has none. */
export function ProjectCover({ project, sizes, preload = false }: Props) {
    if (project.thumbnail) {
        return (
            <div className="relative aspect-card w-full bg-surface">
                <Image
                    src={project.thumbnail.url}
                    alt={project.thumbnail.alt || `Screenshot of ${project.title}`}
                    fill
                    sizes={sizes}
                    preload={preload}
                    fetchPriority={preload ? 'high' : 'auto'}
                    className="media-mono object-cover object-top"
                />
            </div>
        );
    }

    // Decorative ghost word, drawn as CSS content so it is not read or contrast-checked as text.
    return (
        <div aria-hidden className="grid aspect-card w-full place-items-center overflow-hidden bg-surface px-6">
            <span
                data-ghost={project.cover_label ?? project.title.split(' ')[0]}
                className="ghost-word text-display-sm tracking-display uppercase"
            />
        </div>
    );
}
