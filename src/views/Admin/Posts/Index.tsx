'use client';

import { Link } from '@/lib/inertia';
import { ExternalLink, Pencil, Plus, Trash2 } from 'lucide-react';
import { StateBadge, confirmDelete, type PublishState } from '@/components/admin/ListControls';
import { AdminLayout } from '@/layouts/AdminLayout';

interface PostRow {
    id: number;
    title: string;
    slug: string;
    state: PublishState;
    published_at: string | null;
    updated_at: string;
}

const dateFormat = new Intl.DateTimeFormat('en-GB', { day: 'numeric', month: 'short', year: 'numeric' });

export default function PostsIndex({ posts }: { posts: PostRow[] }) {
    return (
        <AdminLayout
            title="Posts"
            actions={
                <Link href="/admin/posts/create" className="pill h-10 bg-hot px-4 text-white">
                    <Plus size={16} aria-hidden /> New post
                </Link>
            }
        >
            {posts.length === 0 ? (
                <div className="card-hard rounded-lg bg-paper p-8">
                    <p className="caps text-h3">No posts yet</p>
                    <Link href="/admin/posts/create" className="pill mt-4 bg-hot text-white">
                        Write the first one
                    </Link>
                </div>
            ) : (
                <ul className="card-hard divide-y-2 divide-ink overflow-hidden rounded-lg bg-paper">
                    {posts.map((post) => (
                        <li key={post.id} className="flex flex-wrap items-center gap-4 p-4 sm:flex-nowrap">
                            <div className="min-w-0 flex-1">
                                <Link
                                    href={`/admin/posts/${post.slug}/edit`}
                                    className="block truncate font-semibold hover:text-hot"
                                >
                                    {post.title}
                                </Link>
                                <p className="truncate text-[0.875rem] text-mid">
                                    /blog/{post.slug}
                                    {post.published_at && ` · ${dateFormat.format(new Date(post.published_at))}`}
                                </p>
                            </div>
                            <StateBadge state={post.state} />
                            <div className="flex gap-1">
                                {post.state === 'published' && (
                                    <a
                                        href={`/blog/${post.slug}`}
                                        target="_blank"
                                        rel="noreferrer"
                                        aria-label={`View ${post.title} on the site`}
                                        className="grid size-9 place-items-center rounded-full hover:bg-grey"
                                    >
                                        <ExternalLink size={16} />
                                    </a>
                                )}
                                <Link
                                    href={`/admin/posts/${post.slug}/edit`}
                                    aria-label={`Edit ${post.title}`}
                                    className="grid size-9 place-items-center rounded-full hover:bg-grey"
                                >
                                    <Pencil size={16} />
                                </Link>
                                <button
                                    type="button"
                                    onClick={() =>
                                        confirmDelete(`/admin/posts/${post.slug}`, post.title, { preserveScroll: true })
                                    }
                                    aria-label={`Delete ${post.title}`}
                                    className="grid size-9 cursor-pointer place-items-center rounded-full text-hot hover:bg-hot hover:text-white"
                                >
                                    <Trash2 size={16} />
                                </button>
                            </div>
                        </li>
                    ))}
                </ul>
            )}
        </AdminLayout>
    );
}
