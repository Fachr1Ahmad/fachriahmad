import type { Metadata } from 'next';

import { inbox } from '@/data/admin';
import { requireAdmin } from '@/lib/auth';
import { Page } from '@/lib/page';
import MessagesIndex from '@/views/Admin/Messages/Index';

export const metadata: Metadata = { title: 'Inbox' };

export default async function InboxPage({ searchParams }: PageProps<'/admin/messages'>) {
    await requireAdmin();
    const { unread } = await searchParams;
    const unreadOnly = unread === '1' || unread === 'true';

    return (
        <Page>
            <MessagesIndex messages={await inbox(unreadOnly)} unread_only={unreadOnly} />
        </Page>
    );
}
