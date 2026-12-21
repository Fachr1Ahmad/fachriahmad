import type { Metadata } from 'next';
import { notFound } from 'next/navigation';

import { projectDetail, publishedProjects } from '@/data/public';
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
    const { slug } = await params;
    const [project, projects] = await Promise.all([projectDetail(slug), publishedProjects()]);
    if (!project) notFound();

    const index = projects.findIndex((card) => card.slug === slug);
    const next = projects.length > 1 ? projects[(index + 1) % projects.length] : null;

    return (
        <Page>
            <ProjectsShow project={project} next={next && { title: next.title, slug: next.slug }} />
        </Page>
    );
}
