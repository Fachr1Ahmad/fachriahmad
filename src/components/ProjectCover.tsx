import Image from 'next/image';

import type { ProjectCard } from '@/types';

type Props = {
    project: ProjectCard;
    sizes: string;
    preload?: boolean;
};

/** The project's thumbnail at 16:10, or a typographic cover when it has none. */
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
                    className="object-cover object-top"
                />
            </div>
        );
    }

    return (
        <div aria-hidden className="cover-grid flex aspect-card w-full items-end bg-surface p-6">
            <span className="font-mono text-heading font-medium text-muted">
                {project.cover_label ?? project.title.split(' ')[0]}
            </span>
        </div>
    );
}
