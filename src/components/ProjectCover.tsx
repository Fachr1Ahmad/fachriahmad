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

    // Typographic cover. Decorative: the card already names the project.
    return (
        <div
            aria-hidden
            className="cover-type flex aspect-card w-full flex-col justify-end overflow-hidden bg-surface p-6 md:p-8"
        >
            <span className="text-display-sm font-black tracking-display text-fg uppercase italic">
                {project.cover_label ?? project.title.split(' ')[0]}
            </span>
        </div>
    );
}
