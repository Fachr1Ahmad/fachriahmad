import type { Metadata } from 'next';
import { notFound } from 'next/navigation';

import { editablePost, mediaLibrary } from '@/data/admin';
import { requireAdmin } from '@/lib/auth';
import { Page } from '@/lib/page';
import PostForm from '@/views/Admin/Posts/Form';

export async function generateMetadata({ params }: PageProps<'/admin/posts/[slug]/edit'>): Promise<Metadata> {
    const post = await editablePost((await params).slug);
    return { title: post ? `Edit ${post.title}` : 'Not Found' };
}

export default async function EditPostPage({ params }: PageProps<'/admin/posts/[slug]/edit'>) {
    await requireAdmin();
    const [post, media] = await Promise.all([editablePost((await params).slug), mediaLibrary()]);
    if (!post) notFound();

    return (
        <Page>
            <PostForm key={post.slug} post={post} media={media} />
        </Page>
    );
}
