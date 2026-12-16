import type { Metadata } from 'next';

import { allSkills } from '@/data/public';
import { requireAdmin } from '@/lib/auth';
import { Page } from '@/lib/page';
import SkillsIndex from '@/views/Admin/Skills/Index';

export const metadata: Metadata = { title: 'Skills' };

export default async function AdminSkillsPage() {
    await requireAdmin();

    return (
        <Page>
            <SkillsIndex skills={await allSkills()} />
        </Page>
    );
}
