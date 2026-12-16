import type { Metadata } from 'next';

import { postRows } from '@/data/admin';
import { requireAdmin } from '@/lib/auth';
import { Page } from '@/lib/page';
import PostsIndex from '@/views/Admin/Posts/Index';

export const metadata: Metadata = { title: 'Posts' };

export default async function AdminPostsPage() {
    await requireAdmin();

    return (
        <Page>
            <PostsIndex posts={await postRows()} />
        </Page>
    );
}
