'use client';

import { Link } from '@/lib/inertia';
import { ArrowLeft } from 'lucide-react';
import { MaskHeading, Reveal } from '@/components/Reveal';
import { PublicLayout } from '@/layouts/PublicLayout';
import type { PostDetail } from '@/types';

export default function BlogShow({ post }: { post: PostDetail }) {
    return (
        <PublicLayout>
            <article className="gutter pt-28 pb-[var(--section)] md:pt-36">
                <div className="mx-auto max-w-[46rem]">
                    <Link href="/blog" className="eyebrow text-mid hover:text-ink">
                        <ArrowLeft size={16} /> All posts
                    </Link>
                    <MaskHeading as="h1" lines={[post.title]} className="caps text-h2 mt-6" />
                    <p className="mt-4 text-[0.9375rem] text-mid tabular-nums">
                        {post.published_at && post.date && <time dateTime={post.published_at}>{post.date}</time>}
                        {' · '}
                        {post.reading_minutes} min read
                    </p>
                </div>

                {post.cover && (
                    <Reveal className="mx-auto mt-10 max-w-5xl">
                        <img
                            src={post.cover.url}
                            alt={post.cover.alt}
                            className="card-hard aspect-[16/9] w-full rounded-lg object-cover"
                        />
                    </Reveal>
                )}

                <div
                    className="rich-text text-lead mx-auto mt-12 max-w-[46rem] text-mid"
                    dangerouslySetInnerHTML={{ __html: post.body_html }}
                />

                <div className="mx-auto mt-16 max-w-[46rem] border-t-[3px] border-ink pt-6">
                    <Link href="/blog" className="pill pill-outline">
                        <ArrowLeft size={16} aria-hidden /> More posts
                    </Link>
                </div>
            </article>
        </PublicLayout>
    );
}
