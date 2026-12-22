'use client';

import { ArrowUpRight } from 'lucide-react';
import Image from 'next/image';

import { SectionHeader } from '@/components/SectionHeader';
import { PublicLayout } from '@/layouts/PublicLayout';
import { Link } from '@/lib/inertia';
import type { PostCard } from '@/types';

export function PostMeta({ post }: { post: PostCard }) {
    return (
        <p className="section-label">
            {post.published_at && post.date && <time dateTime={post.published_at}>{post.date}</time>}
            {post.date && ' · '}
            {post.reading_minutes} min read
        </p>
    );
}

export default function BlogIndex({ posts }: { posts: PostCard[] }) {
    return (
        <PublicLayout>
            <section aria-labelledby="blog-title" className="container-page pt-36 pb-section-sm md:pt-40 md:pb-section">
                <SectionHeader as="h1" id="blog-title" label="Notes — Blog" title={['The', 'Blog.']} />
                <p className="mt-12 max-w-prose text-large text-muted">
                    What I learn while automating reports, wrangling big datasets and shipping web apps.
                </p>

                {posts.length === 0 ? (
                    <div className="card mt-12 p-6 md:p-8">
                        <p className="text-title font-black uppercase">First post soon</p>
                        <p className="mt-2 text-muted">Nothing published yet. Check back shortly.</p>
                    </div>
                ) : (
                    <ul className="mt-12 grid grid-cols-1 items-stretch gap-gutter md:grid-cols-2">
                        {posts.map((post, i) => (
                            <li key={post.slug}>
                                <article className="card group relative flex h-full flex-col overflow-hidden transition-colors duration-300 hover:border-dim">
                                    {post.cover && (
                                        <div className="relative aspect-card border-b border-edge">
                                            <Image
                                                src={post.cover.url}
                                                alt={post.cover.alt}
                                                fill
                                                sizes="(min-width: 768px) 600px, 100vw"
                                                preload={i === 0}
                                                fetchPriority={i === 0 ? 'high' : 'auto'}
                                                className="media-mono object-cover"
                                            />
                                        </div>
                                    )}
                                    <div className="flex flex-1 flex-col p-6 md:p-8">
                                        <PostMeta post={post} />
                                        <h2 className="mt-4 text-title font-black tracking-tight uppercase">
                                            <Link
                                                href={`/blog/${post.slug}`}
                                                className="after:absolute after:inset-0 after:rounded-card focus-visible:outline-none focus-visible:after:outline-2 focus-visible:after:outline-fg"
                                            >
                                                {post.title}
                                            </Link>
                                        </h2>
                                        <p className="mt-4 line-clamp-3 text-body text-muted">{post.excerpt}</p>
                                        <span
                                            aria-hidden
                                            className="mt-auto inline-flex items-center gap-2 pt-6 font-mono text-label tracking-wide text-fg uppercase"
                                        >
                                            Read
                                            <ArrowUpRight
                                                size={16}
                                                className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 motion-reduce:transform-none"
                                            />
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
