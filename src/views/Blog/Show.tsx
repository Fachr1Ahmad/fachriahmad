'use client';

import { ArrowLeft } from 'lucide-react';
import Image from 'next/image';

import { PublicLayout } from '@/layouts/PublicLayout';
import { Link } from '@/lib/inertia';
import type { PostDetail } from '@/types';

import { PostMeta } from './Index';

export default function BlogShow({ post }: { post: PostDetail }) {
    return (
        <PublicLayout>
            <article aria-labelledby="post-title" className="container-page pt-36 pb-section-sm md:pt-40 md:pb-section">
                <Link href="/blog" className="text-link">
                    <ArrowLeft size={16} aria-hidden /> All posts
                </Link>

                <header className="mt-8">
                    <PostMeta post={post} />
                    <h1
                        id="post-title"
                        className="mt-6 max-w-[20ch] text-heading font-black tracking-display text-balance uppercase md:text-display-sm md:leading-none"
                    >
                        {post.title}
                    </h1>
                    <div className="rule mt-8" />
                    {post.excerpt && <p className="mt-12 max-w-prose text-large text-muted">{post.excerpt}</p>}
                </header>

                {post.cover && (
                    <div className="group relative mt-12 aspect-card overflow-hidden rounded-card border border-edge">
                        <Image
                            src={post.cover.url}
                            alt={post.cover.alt}
                            fill
                            sizes="(min-width: 1328px) 1200px, 100vw"
                            preload
                            fetchPriority="high"
                            className="media-mono object-cover"
                        />
                    </div>
                )}

                <div className="prose-site mt-12" dangerouslySetInnerHTML={{ __html: post.body_html }} />

                <div className="mt-section-sm max-w-prose border-t border-edge pt-8">
                    <Link href="/blog" className="btn-ghost">
                        <ArrowLeft size={16} aria-hidden /> More posts
                    </Link>
                </div>
            </article>
        </PublicLayout>
    );
}
