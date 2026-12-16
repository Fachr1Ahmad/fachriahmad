import type { Metadata } from 'next';

import { dashboard } from '@/data/admin';
import { requireAdmin } from '@/lib/auth';
import { Page } from '@/lib/page';
import Dashboard from '@/views/Admin/Dashboard';

export const metadata: Metadata = { title: 'Dashboard' };

export default async function DashboardPage() {
    await requireAdmin();
    const { counts, recent_messages } = await dashboard();

    return (
        <Page>
            <Dashboard counts={counts} recent_messages={recent_messages} />
        </Page>
    );
}
