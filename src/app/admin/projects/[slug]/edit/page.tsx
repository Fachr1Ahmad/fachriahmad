import type { Metadata } from 'next';
import { notFound } from 'next/navigation';

import { editableProject, mediaLibrary, projectCategories } from '@/data/admin';
import { requireAdmin } from '@/lib/auth';
import { Page } from '@/lib/page';
import ProjectForm from '@/views/Admin/Projects/Form';

export async function generateMetadata({ params }: PageProps<'/admin/projects/[slug]/edit'>): Promise<Metadata> {
    const project = await editableProject((await params).slug);
    return { title: project ? `Edit ${project.title}` : 'Not Found' };
}

export default async function EditProjectPage({ params }: PageProps<'/admin/projects/[slug]/edit'>) {
    await requireAdmin();
    const [project, media, categories] = await Promise.all([
        editableProject((await params).slug),
        mediaLibrary(),
        projectCategories(),
    ]);
    if (!project) notFound();

    return (
        <Page>
            <ProjectForm key={project.slug} project={project} media={media} categories={categories} />
        </Page>
    );
}
