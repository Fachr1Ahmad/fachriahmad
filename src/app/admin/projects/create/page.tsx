import type { Metadata } from 'next';

import { mediaLibrary, projectCategories } from '@/data/admin';
import { requireAdmin } from '@/lib/auth';
import { Page } from '@/lib/page';
import ProjectForm from '@/views/Admin/Projects/Form';

export const metadata: Metadata = { title: 'New project' };

export default async function CreateProjectPage() {
    await requireAdmin();
    const [media, categories] = await Promise.all([mediaLibrary(), projectCategories()]);

    return (
        <Page>
            <ProjectForm project={null} media={media} categories={categories} />
        </Page>
    );
}
