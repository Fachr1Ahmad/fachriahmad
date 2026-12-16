import type { Metadata } from 'next';
import { notFound } from 'next/navigation';

import { postDetail } from '@/data/public';
import { Page } from '@/lib/page';
import BlogShow from '@/views/Blog/Show';

export async function generateMetadata({ params }: PageProps<'/blog/[slug]'>): Promise<Metadata> {
    const post = await postDetail((await params).slug);
    if (!post) return {};

    return {
        title: post.title,
        description: post.excerpt,
        openGraph: post.cover ? { images: [{ url: post.cover.url, alt: post.cover.alt }] } : undefined,
    };
}

export default async function PostPage({ params }: PageProps<'/blog/[slug]'>) {
    const post = await postDetail((await params).slug);
    if (!post) notFound();

    return (
        <Page>
            <BlogShow post={post} />
        </Page>
    );
}
