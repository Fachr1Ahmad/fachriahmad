import type { Metadata } from 'next';
import { notFound } from 'next/navigation';

import { editableSkill } from '@/data/admin';
import { requireAdmin } from '@/lib/auth';
import { Page } from '@/lib/page';
import { routeId } from '@/lib/params';
import SkillForm from '@/views/Admin/Skills/Form';

export async function generateMetadata({ params }: PageProps<'/admin/skills/[id]/edit'>): Promise<Metadata> {
    const skill = await editableSkill(routeId((await params).id));
    return { title: skill ? `Edit ${skill.name}` : 'Not Found' };
}

export default async function EditSkillPage({ params }: PageProps<'/admin/skills/[id]/edit'>) {
    await requireAdmin();
    const skill = await editableSkill(routeId((await params).id));
    if (!skill) notFound();

    return (
        <Page>
            <SkillForm key={skill.id} skill={skill} />
        </Page>
    );
}
