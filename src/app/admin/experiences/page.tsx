import type { Metadata } from 'next';

import { experienceItems } from '@/data/public';
import { requireAdmin } from '@/lib/auth';
import { Page } from '@/lib/page';
import ExperiencesIndex from '@/views/Admin/Experiences/Index';

export const metadata: Metadata = { title: 'Experiences' };

export default async function AdminExperiencesPage() {
    await requireAdmin();

    return (
        <Page>
            <ExperiencesIndex experiences={await experienceItems()} />
        </Page>
    );
}
