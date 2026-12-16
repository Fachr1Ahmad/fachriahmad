'use client';

import { useState, type FormEvent } from 'react';
import { Link, useForm } from '@/lib/inertia';
import { ArrowLeft, Trash2 } from 'lucide-react';
import { Field, slugify } from '@/components/admin/Field';
import { StateBadge, confirmDelete, localNow, type PublishState } from '@/components/admin/ListControls';
import { MarkdownEditor } from '@/components/admin/MarkdownEditor';
import { SingleImagePicker } from '@/components/admin/MediaPicker';
import { AdminLayout } from '@/layouts/AdminLayout';
import type { MediaItem } from '@/types';

interface EditablePost {
    title: string;
    slug: string;
    excerpt: string;
    body: string;
    cover_id: number | null;
    status: 'draft' | 'published';
    published_at: string | null;
    state: PublishState;
}

export default function PostForm({ post, media }: { post: EditablePost | null; media: MediaItem[] }) {
    const editing = post !== null;
    const [slugTouched, setSlugTouched] = useState(editing);

    const form = useForm({
        title: post?.title ?? '',
        slug: post?.slug ?? '',
        excerpt: post?.excerpt ?? '',
        body: post?.body ?? '',
        cover_id: post?.cover_id ?? null,
        status: post?.status ?? 'draft',
        published_at: post?.published_at ?? '',
    });
    const { data, setData, errors, processing } = form;

    const submit = (event: FormEvent) => {
        event.preventDefault();
        if (editing) {
            form.put(`/admin/posts/${post.slug}`, { preserveScroll: true });
        } else {
            form.post('/admin/posts', { preserveScroll: true });
        }
    };

    return (
        <AdminLayout
            title={editing ? 'Edit post' : 'New post'}
            actions={
                <Link href="/admin/posts" className="pill pill-outline h-10 px-4">
                    <ArrowLeft size={16} aria-hidden /> All posts
                </Link>
            }
        >
            <form onSubmit={submit} className="grid gap-8 xl:grid-cols-[minmax(0,1fr)_20rem]" noValidate>
                <section className="card-hard space-y-5 rounded-lg bg-paper p-5 md:p-6">
                    <Field id="title" label="Title" error={errors.title}>
                        <input
                            id="title"
                            value={data.title}
                            onChange={(event) =>
                                setData((current) => ({
                                    ...current,
                                    title: event.target.value,
                                    slug: slugTouched ? current.slug : slugify(event.target.value),
                                }))
                            }
                            aria-invalid={Boolean(errors.title)}
                            aria-describedby={errors.title ? 'title-error' : undefined}
                            className="field-input"
                        />
                    </Field>
                    <Field
                        id="slug"
                        label="Slug"
                        error={errors.slug}
                        hint={
                            <>
                                /blog/{data.slug || slugify(data.title) || '…'} · leave empty to build it from the title
                            </>
                        }
                    >
                        <input
                            id="slug"
                            value={data.slug}
                            onChange={(event) => {
                                setSlugTouched(true);
                                setData('slug', event.target.value.toLowerCase());
                            }}
                            aria-invalid={Boolean(errors.slug)}
                            aria-describedby={errors.slug ? 'slug-error' : undefined}
                            className="field-input font-mono text-[0.9375rem]"
                        />
                    </Field>
                    <Field
                        id="excerpt"
                        label="Excerpt"
                        error={errors.excerpt}
                        hint="One or two sentences for the blog list and search results."
                    >
                        <textarea
                            id="excerpt"
                            rows={3}
                            value={data.excerpt}
                            onChange={(event) => setData('excerpt', event.target.value)}
                            aria-invalid={Boolean(errors.excerpt)}
                            className="field-input"
                        />
                    </Field>
                    <Field id="body" label="Body" error={errors.body}>
                        <MarkdownEditor
                            id="body"
                            value={data.body}
                            onChange={(value) => setData('body', value)}
                            invalid={Boolean(errors.body)}
                            rows={24}
                        />
                    </Field>
                </section>

                <aside className="space-y-6">
                    <section className="card-hard space-y-4 rounded-lg bg-paper p-5">
                        <div className="flex items-center justify-between gap-2">
                            <h2 className="caps text-h3">Publish</h2>
                            {post && <StateBadge state={post.state} />}
                        </div>
                        <fieldset>
                            <legend className="field-label">Status</legend>
                            <div className="mt-2 flex gap-2">
                                {(['draft', 'published'] as const).map((status) => (
                                    <label
                                        key={status}
                                        className={`pill h-10 cursor-pointer px-4 capitalize ${
                                            data.status === status ? 'bg-ink text-paper' : 'pill-outline'
                                        }`}
                                    >
                                        <input
                                            type="radio"
                                            name="status"
                                            value={status}
                                            checked={data.status === status}
                                            onChange={() => setData('status', status)}
                                            className="sr-only"
                                        />
                                        {status}
                                    </label>
                                ))}
                            </div>
                        </fieldset>
                        <Field
                            id="published_at"
                            label="Publish date"
                            error={errors.published_at}
                            hint="Jakarta time. Published with no date goes live now; a future date schedules it."
                        >
                            <input
                                id="published_at"
                                type="datetime-local"
                                value={data.published_at ?? ''}
                                onChange={(event) => setData('published_at', event.target.value)}
                                aria-invalid={Boolean(errors.published_at)}
                                className="field-input"
                            />
                        </Field>
                        <button
                            type="button"
                            onClick={() => setData('published_at', localNow())}
                            className="pill pill-outline h-9 cursor-pointer px-3 text-[0.875rem]"
                        >
                            Now
                        </button>
                        <button
                            type="submit"
                            disabled={processing}
                            className="pill h-12 w-full cursor-pointer bg-hot text-white disabled:opacity-60"
                        >
                            {processing ? 'Saving…' : editing ? 'Save changes' : 'Create post'}
                        </button>
                        {Object.keys(errors).length > 0 && (
                            <p className="field-error" role="alert">
                                Some fields need attention.
                            </p>
                        )}
                    </section>

                    <section className="card-hard space-y-4 rounded-lg bg-paper p-5">
                        <Field id="cover" label="Cover image" error={errors.cover_id}>
                            <SingleImagePicker
                                media={media}
                                value={data.cover_id}
                                onChange={(id) => setData('cover_id', id)}
                            />
                        </Field>
                    </section>

                    {editing && (
                        <button
                            type="button"
                            onClick={() => confirmDelete(`/admin/posts/${post.slug}`, post.title)}
                            className="pill h-11 w-full cursor-pointer border-2 border-hot text-hot hover:bg-hot hover:text-white"
                        >
                            <Trash2 size={16} aria-hidden /> Delete post
                        </button>
                    )}
                </aside>
            </form>
        </AdminLayout>
    );
}
