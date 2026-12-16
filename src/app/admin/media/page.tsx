import type { Metadata } from 'next';

import { mediaLibrary } from '@/data/admin';
import { requireAdmin } from '@/lib/auth';
import { Page } from '@/lib/page';
import MediaIndex from '@/views/Admin/Media/Index';

export const metadata: Metadata = { title: 'Media' };

export default async function MediaPage() {
    await requireAdmin();

    return (
        <Page>
            <MediaIndex media={await mediaLibrary()} />
        </Page>
    );
}
