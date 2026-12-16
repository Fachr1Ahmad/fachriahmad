import type { Metadata } from 'next';

import { requireAdmin } from '@/lib/auth';
import { Page } from '@/lib/page';
import ExperienceForm from '@/views/Admin/Experiences/Form';

export const metadata: Metadata = { title: 'New experience' };

export default async function CreateExperiencePage() {
    await requireAdmin();

    return (
        <Page>
            <ExperienceForm experience={null} />
        </Page>
    );
}
