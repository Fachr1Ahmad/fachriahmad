'use client';

import { ArrowRight } from 'lucide-react';
import Image from 'next/image';

import { SectionHeader } from '@/components/SectionHeader';
import { PublicLayout } from '@/layouts/PublicLayout';
import { Link } from '@/lib/inertia';
import type { PostCard } from '@/types';

export function PostMeta({ post }: { post: PostCard }) {
    return (
        <p className="font-mono text-label text-muted uppercase">
            {post.published_at && post.date && <time dateTime={post.published_at}>{post.date}</time>}
            {post.date && ' · '}
            {post.reading_minutes} min read
        </p>
    );
}

export default function BlogIndex({ posts }: { posts: PostCard[] }) {
    return (
        <PublicLayout>
            <section aria-labelledby="blog-title" className="container-page pt-section-sm">
                <SectionHeader as="h1" id="blog-title" label="Notes" title="Blog" />
                <p className="mt-6 max-w-prose text-large text-muted">
                    What I learn while automating reports, wrangling big datasets and shipping web apps.
                </p>

                {posts.length === 0 ? (
                    <div className="card mt-12 p-6">
                        <p className="text-large font-bold">First post soon</p>
                        <p className="mt-2 text-muted">Nothing published yet — check back shortly.</p>
                    </div>
                ) : (
                    <ul className="mt-12 grid grid-cols-1 gap-gutter md:grid-cols-2 lg:grid-cols-3">
                        {posts.map((post, i) => (
                            <li key={post.slug}>
                                <article className="card relative flex h-full flex-col overflow-hidden transition-colors duration-200 hover:border-muted">
                                    {post.cover && (
                                        <div className="relative aspect-card border-b border-edge">
                                            <Image
                                                src={post.cover.url}
                                                alt={post.cover.alt}
                                                fill
                                                sizes="(min-width: 1024px) 360px, (min-width: 768px) 50vw, 100vw"
                                                preload={i === 0}
                                                fetchPriority={i === 0 ? 'high' : 'auto'}
                                                className="object-cover"
                                            />
                                        </div>
                                    )}
                                    <div className="flex flex-1 flex-col p-6">
                                        <PostMeta post={post} />
                                        <h2 className="mt-2 text-large font-bold">
                                            <Link href={`/blog/${post.slug}`} className="after:absolute after:inset-0">
                                                {post.title}
                                            </Link>
                                        </h2>
                                        <p className="mt-2 line-clamp-3 text-small text-muted">{post.excerpt}</p>
                                        <span
                                            aria-hidden
                                            className="mt-auto inline-flex min-h-touch items-center gap-2 pt-4 text-small font-bold"
                                        >
                                            Read <ArrowRight size={20} />
                                        </span>
                                    </div>
                                </article>
                            </li>
                        ))}
                    </ul>
                )}
            </section>
        </PublicLayout>
    );
}
