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
            <article aria-labelledby="post-title" className="container-page pt-section-sm">
                <Link href="/blog" className="text-link text-muted">
                    <ArrowLeft size={20} aria-hidden /> All posts
                </Link>

                <header className="mt-8 max-w-prose">
                    <PostMeta post={post} />
                    <h1 id="post-title" className="mt-4 text-heading font-extrabold tracking-display">
                        {post.title}
                    </h1>
                    {post.excerpt && <p className="mt-6 text-large text-muted">{post.excerpt}</p>}
                </header>

                {post.cover && (
                    <div className="card relative mt-12 aspect-card overflow-hidden">
                        <Image
                            src={post.cover.url}
                            alt={post.cover.alt}
                            fill
                            sizes="(min-width: 1200px) 1072px, 100vw"
                            preload
                            fetchPriority="high"
                            className="object-cover"
                        />
                    </div>
                )}

                <div className="prose-site mt-12" dangerouslySetInnerHTML={{ __html: post.body_html }} />

                <div className="mt-section-sm max-w-prose border-t border-edge pt-8">
                    <Link href="/blog" className="btn-ghost">
                        <ArrowLeft size={20} aria-hidden /> More posts
                    </Link>
                </div>
            </article>
        </PublicLayout>
    );
}
