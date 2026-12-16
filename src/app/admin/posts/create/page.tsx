import type { Metadata } from 'next';

import { mediaLibrary } from '@/data/admin';
import { requireAdmin } from '@/lib/auth';
import { Page } from '@/lib/page';
import PostForm from '@/views/Admin/Posts/Form';

export const metadata: Metadata = { title: 'New post' };

export default async function CreatePostPage() {
    await requireAdmin();

    return (
        <Page>
            <PostForm post={null} media={await mediaLibrary()} />
        </Page>
    );
}
