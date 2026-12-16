import type { Metadata } from 'next';

import { publishedPosts } from '@/data/public';
import { Page } from '@/lib/page';
import BlogIndex from '@/views/Blog/Index';

export const metadata: Metadata = {
    title: 'Blog',
    description: 'Notes on data work, reporting automation and building web apps with Laravel and React.',
};

export default async function BlogPage() {
    return (
        <Page>
            <BlogIndex posts={await publishedPosts()} />
        </Page>
    );
}
