import type { Metadata } from 'next';

import { projectRows } from '@/data/admin';
import { requireAdmin } from '@/lib/auth';
import { Page } from '@/lib/page';
import ProjectsIndex from '@/views/Admin/Projects/Index';

export const metadata: Metadata = { title: 'Projects' };

export default async function AdminProjectsPage() {
    await requireAdmin();

    return (
        <Page>
            <ProjectsIndex projects={await projectRows()} />
        </Page>
    );
}
