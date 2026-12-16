import type { Metadata } from 'next';

import { requireAdmin } from '@/lib/auth';
import { Page } from '@/lib/page';
import SkillForm from '@/views/Admin/Skills/Form';

export const metadata: Metadata = { title: 'New skill' };

export default async function CreateSkillPage() {
    await requireAdmin();

    return (
        <Page>
            <SkillForm skill={null} />
        </Page>
    );
}
