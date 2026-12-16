'use client';

import { Link } from '@/lib/inertia';
import { ArrowUpRight } from 'lucide-react';
import { MaskHeading, Reveal } from '@/components/Reveal';
import { PublicLayout } from '@/layouts/PublicLayout';
import type { PostCard } from '@/types';

function Meta({ post }: { post: PostCard }) {
    return (
        <p className="text-[0.875rem] text-mid tabular-nums">
            {post.published_at && post.date && <time dateTime={post.published_at}>{post.date}</time>}
            {' · '}
            {post.reading_minutes} min read
        </p>
    );
}

export default function BlogIndex({ posts }: { posts: PostCard[] }) {
    const [lead, ...rest] = posts;

    return (
        <PublicLayout>
            <section className="gutter pt-32 pb-[var(--section)] md:pt-40">
                <MaskHeading as="h1" lines={['Notes &', 'Write-ups']} className="caps text-display" />
                <Reveal delay={0.1}>
                    <p className="text-lead mt-6 max-w-[34rem] text-mid">
                        What I learn while automating reports, wrangling big datasets and shipping web apps.
                    </p>
                </Reveal>

                {posts.length === 0 ? (
                    <div className="card-hard mt-12 rounded-lg p-8">
                        <p className="caps text-h3">First post soon</p>
                        <p className="mt-2 text-mid">Nothing published yet — check back shortly.</p>
                    </div>
                ) : (
                    <>
                        <Reveal className="mt-12">
                            <Link
                                href={`/blog/${lead.slug}`}
                                className="card-hard card-hard-hover group grid overflow-hidden rounded-lg md:grid-cols-2"
                            >
                                <div className="aspect-[16/10] bg-night md:aspect-auto">
                                    {lead.cover ? (
                                        <img
                                            src={lead.cover.url}
                                            alt={lead.cover.alt}
                                            className="h-full w-full object-cover transition-transform duration-1000 group-hover:scale-105"
                                        />
                                    ) : (
                                        <span
                                            aria-hidden
                                            className="caps grid h-full min-h-56 place-items-center text-[clamp(2.5rem,5vw,4rem)] text-hot"
                                        >
                                            Latest
                                        </span>
                                    )}
                                </div>
                                <div className="flex flex-col justify-center gap-4 p-6 md:p-10">
                                    <p className="eyebrow text-hot">Latest</p>
                                    <h2 className="caps text-h2 group-hover:text-hot">{lead.title}</h2>
                                    <p className="text-lead text-mid">{lead.excerpt}</p>
                                    <Meta post={lead} />
                                </div>
                            </Link>
                        </Reveal>

                        {rest.length > 0 && (
                            <ul className="mt-12 grid gap-x-6 gap-y-10 md:grid-cols-2 lg:grid-cols-3">
                                {rest.map((post, i) => (
                                    <li key={post.slug}>
                                        <Reveal delay={(i % 3) * 0.06}>
                                            <Link href={`/blog/${post.slug}`} className="group block">
                                                <div className="card-hard card-hard-hover aspect-[16/10] overflow-hidden rounded-lg bg-night">
                                                    {post.cover && (
                                                        <img
                                                            src={post.cover.url}
                                                            alt={post.cover.alt}
                                                            loading="lazy"
                                                            className="h-full w-full object-cover transition-transform duration-1000 group-hover:scale-105"
                                                        />
                                                    )}
                                                </div>
                                                <h2 className="mt-4 flex items-start justify-between gap-3 text-[1.25rem] font-semibold group-hover:text-hot">
                                                    {post.title}
                                                    <ArrowUpRight size={18} className="mt-1 shrink-0" aria-hidden />
                                                </h2>
                                                <p className="mt-2 line-clamp-3 text-mid">{post.excerpt}</p>
                                                <div className="mt-3">
                                                    <Meta post={post} />
                                                </div>
                                            </Link>
                                        </Reveal>
                                    </li>
                                ))}
                            </ul>
                        )}
                    </>
                )}
            </section>
        </PublicLayout>
    );
}
