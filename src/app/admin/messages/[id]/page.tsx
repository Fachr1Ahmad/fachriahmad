import type { Metadata } from 'next';
import { notFound } from 'next/navigation';

import { findMessage } from '@/data/admin';
import { requireAdmin } from '@/lib/auth';
import { Page } from '@/lib/page';
import { routeId } from '@/lib/params';
import MessageShow from '@/views/Admin/Messages/Show';

export async function generateMetadata({ params }: PageProps<'/admin/messages/[id]'>): Promise<Metadata> {
    const message = await findMessage(routeId((await params).id));
    return { title: message ? `Message from ${message.name}` : 'Not Found' };
}

export default async function MessagePage({ params }: PageProps<'/admin/messages/[id]'>) {
    await requireAdmin();
    const message = await findMessage(routeId((await params).id));
    if (!message) notFound();

    return (
        <Page>
            <MessageShow message={message} />
        </Page>
    );
}
