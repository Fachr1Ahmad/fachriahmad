import type { Metadata } from 'next';
import { notFound } from 'next/navigation';

import { editableExperience } from '@/data/admin';
import { requireAdmin } from '@/lib/auth';
import { Page } from '@/lib/page';
import { routeId } from '@/lib/params';
import ExperienceForm from '@/views/Admin/Experiences/Form';

export async function generateMetadata({ params }: PageProps<'/admin/experiences/[id]/edit'>): Promise<Metadata> {
    const experience = await editableExperience(routeId((await params).id));
    return { title: experience ? `Edit ${experience.organization}` : 'Not Found' };
}

export default async function EditExperiencePage({ params }: PageProps<'/admin/experiences/[id]/edit'>) {
    await requireAdmin();
    const experience = await editableExperience(routeId((await params).id));
    if (!experience) notFound();

    return (
        <Page>
            <ExperienceForm key={experience.id} experience={experience} />
        </Page>
    );
}
