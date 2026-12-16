import type { Metadata } from 'next';
import { notFound } from 'next/navigation';

import { projectDetail } from '@/data/public';
import { Page } from '@/lib/page';
import ProjectsShow from '@/views/Projects/Show';

export async function generateMetadata({ params }: PageProps<'/projects/[slug]'>): Promise<Metadata> {
    const project = await projectDetail((await params).slug);
    if (!project) return {};

    return {
        title: project.title,
        description: project.summary,
        openGraph: project.thumbnail ? { images: [{ url: project.thumbnail.url, alt: project.thumbnail.alt }] } : undefined,
    };
}

export default async function ProjectPage({ params }: PageProps<'/projects/[slug]'>) {
    const project = await projectDetail((await params).slug);
    if (!project) notFound();

    return (
        <Page>
            <ProjectsShow project={project} />
        </Page>
    );
}
