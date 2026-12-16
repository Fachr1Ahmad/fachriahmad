'use client';

import { useState, type FormEvent } from 'react';
import { Link, router, useForm } from '@/lib/inertia';
import { ArrowLeft, Trash2 } from 'lucide-react';
import { Field, firstError, slugify } from '@/components/admin/Field';
import { MarkdownEditor } from '@/components/admin/MarkdownEditor';
import { GalleryPicker, SingleImagePicker } from '@/components/admin/MediaPicker';
import { localNow } from '@/components/admin/ListControls';
import { TagInput } from '@/components/admin/TagInput';
import { AdminLayout } from '@/layouts/AdminLayout';
import type { MediaItem } from '@/types';

interface EditableProject {
    slug: string;
    title: string;
    summary: string;
    body: string;
    category: string;
    tech_stack: string[];
    subtitle: string | null;
    highlight: string | null;
    cover_label: string | null;
    thumbnail_id: number | null;
    gallery: number[];
    github_url: string | null;
    demo_url: string | null;
    is_featured: boolean;
    published_at: string | null;
    status: 'draft' | 'scheduled' | 'published';
}

interface Props {
    project: EditableProject | null;
    media: MediaItem[];
    categories: string[];
}

export default function ProjectForm({ project, media, categories }: Props) {
    const editing = project !== null;
    const [slugTouched, setSlugTouched] = useState(editing);

    const form = useForm({
        title: project?.title ?? '',
        slug: project?.slug ?? '',
        summary: project?.summary ?? '',
        body: project?.body ?? '## Overview\n\n',
        category: project?.category ?? '',
        tech_stack: project?.tech_stack ?? [],
        subtitle: project?.subtitle ?? '',
        highlight: project?.highlight ?? '',
        cover_label: project?.cover_label ?? '',
        thumbnail_id: project?.thumbnail_id ?? null,
        gallery: project?.gallery ?? [],
        github_url: project?.github_url ?? '',
        demo_url: project?.demo_url ?? '',
        is_featured: project?.is_featured ?? false,
        published_at: project?.published_at ?? '',
    });
    const { data, setData, errors, processing } = form;
    const error = (field: string) => firstError(errors as Record<string, string>, field);

    const submit = (event: FormEvent) => {
        event.preventDefault();
        const options = { preserveScroll: true };
        if (editing) {
            form.put(`/admin/projects/${project.slug}`, options);
        } else {
            form.post('/admin/projects', options);
        }
    };

    const destroy = () => {
        if (editing && window.confirm(`Delete “${project.title}”? This cannot be undone.`)) {
            router.delete(`/admin/projects/${project.slug}`);
        }
    };

    const text = (field: 'title' | 'subtitle' | 'highlight' | 'cover_label' | 'github_url' | 'demo_url') => ({
        id: field,
        value: data[field] ?? '',
        'aria-invalid': Boolean(errors[field]),
        'aria-describedby': errors[field] ? `${field}-error` : undefined,
        className: 'field-input',
    });

    return (
        <AdminLayout
            title={editing ? 'Edit project' : 'New project'}
            actions={
                <Link href="/admin/projects" className="pill pill-outline h-10 px-4">
                    <ArrowLeft size={16} aria-hidden /> All projects
                </Link>
            }
        >
            <form onSubmit={submit} className="grid gap-8 xl:grid-cols-[minmax(0,1fr)_20rem]" noValidate>
                <div className="space-y-6">
                    <section className="card-hard space-y-5 rounded-lg bg-paper p-5 md:p-6">
                        <Field id="title" label="Title" error={errors.title}>
                            <input
                                {...text('title')}
                                required
                                onChange={(event) => {
                                    setData((current) => ({
                                        ...current,
                                        title: event.target.value,
                                        slug: slugTouched ? current.slug : slugify(event.target.value),
                                    }));
                                }}
                            />
                        </Field>

                        <Field
                            id="slug"
                            label="Slug"
                            error={errors.slug}
                            hint={
                                <>
                                    /projects/{data.slug || slugify(data.title) || '…'} · leave empty to build it from
                                    the title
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
                            id="summary"
                            label="Summary"
                            error={errors.summary}
                            hint="Shown on project cards and in search results."
                        >
                            <textarea
                                id="summary"
                                rows={3}
                                value={data.summary}
                                onChange={(event) => setData('summary', event.target.value)}
                                aria-invalid={Boolean(errors.summary)}
                                className="field-input"
                            />
                        </Field>

                        <Field id="body" label="Case study" error={errors.body}>
                            <MarkdownEditor
                                id="body"
                                value={data.body}
                                onChange={(value) => setData('body', value)}
                                invalid={Boolean(errors.body)}
                            />
                        </Field>
                    </section>

                    <section className="card-hard space-y-5 rounded-lg bg-paper p-5 md:p-6">
                        <h2 className="caps text-h3">Images</h2>
                        <Field id="thumbnail" label="Thumbnail" error={errors.thumbnail_id}>
                            <SingleImagePicker
                                media={media}
                                value={data.thumbnail_id}
                                onChange={(id) => setData('thumbnail_id', id)}
                            />
                        </Field>
                        <Field id="gallery" label="Gallery" error={error('gallery')}>
                            <GalleryPicker
                                media={media}
                                value={data.gallery}
                                onChange={(ids) => setData('gallery', ids)}
                            />
                        </Field>
                    </section>
                </div>

                <aside className="space-y-6">
                    <section className="card-hard space-y-4 rounded-lg bg-paper p-5">
                        <h2 className="caps text-h3">Publish</h2>
                        <Field
                            id="published_at"
                            label="Publish date"
                            error={errors.published_at}
                            hint="Jakarta time. Empty = draft; a future date schedules it."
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
                        <div className="flex gap-2">
                            <button
                                type="button"
                                onClick={() => setData('published_at', localNow())}
                                className="pill pill-outline h-9 cursor-pointer px-3 text-[0.875rem]"
                            >
                                Now
                            </button>
                            <button
                                type="button"
                                onClick={() => setData('published_at', '')}
                                className="pill pill-outline h-9 cursor-pointer px-3 text-[0.875rem]"
                            >
                                Make draft
                            </button>
                        </div>
                        <label className="flex items-center gap-2 font-semibold">
                            <input
                                type="checkbox"
                                checked={data.is_featured}
                                onChange={(event) => setData('is_featured', event.target.checked)}
                                className="size-4 accent-hot"
                            />
                            Feature on the home page
                        </label>
                        <button
                            type="submit"
                            disabled={processing}
                            className="pill h-12 w-full cursor-pointer bg-hot text-white disabled:opacity-60"
                        >
                            {processing ? 'Saving…' : editing ? 'Save changes' : 'Create project'}
                        </button>
                        {Object.keys(errors).length > 0 && (
                            <p className="field-error" role="alert">
                                Some fields need attention.
                            </p>
                        )}
                    </section>

                    <section className="card-hard space-y-4 rounded-lg bg-paper p-5">
                        <h2 className="caps text-h3">Details</h2>
                        <Field id="category" label="Category" error={errors.category}>
                            <input
                                id="category"
                                list="categories"
                                value={data.category}
                                onChange={(event) => setData('category', event.target.value)}
                                aria-invalid={Boolean(errors.category)}
                                className="field-input"
                            />
                            <datalist id="categories">
                                {categories.map((category) => (
                                    <option key={category} value={category} />
                                ))}
                            </datalist>
                        </Field>
                        <Field
                            id="tech_stack"
                            label="Tech stack"
                            error={error('tech_stack')}
                            hint="Press Enter or comma after each."
                        >
                            <TagInput
                                id="tech_stack"
                                value={data.tech_stack}
                                onChange={(tags) => setData('tech_stack', tags)}
                                invalid={Boolean(error('tech_stack'))}
                            />
                        </Field>
                        <Field id="subtitle" label="Subtitle" error={errors.subtitle} hint="e.g. Full-Stack · Remote">
                            <input
                                {...text('subtitle')}
                                onChange={(event) => setData('subtitle', event.target.value)}
                            />
                        </Field>
                        <Field id="highlight" label="Highlight" error={errors.highlight}>
                            <input
                                {...text('highlight')}
                                onChange={(event) => setData('highlight', event.target.value)}
                            />
                        </Field>
                        <Field
                            id="cover_label"
                            label="Cover label"
                            error={errors.cover_label}
                            hint="Big text on the card when there is no thumbnail."
                        >
                            <input
                                {...text('cover_label')}
                                onChange={(event) => setData('cover_label', event.target.value)}
                            />
                        </Field>
                        <Field id="github_url" label="GitHub URL" error={errors.github_url}>
                            <input
                                {...text('github_url')}
                                type="url"
                                placeholder="https://github.com/…"
                                onChange={(event) => setData('github_url', event.target.value)}
                            />
                        </Field>
                        <Field id="demo_url" label="Demo URL" error={errors.demo_url}>
                            <input
                                {...text('demo_url')}
                                type="url"
                                placeholder="https://…"
                                onChange={(event) => setData('demo_url', event.target.value)}
                            />
                        </Field>
                    </section>

                    {editing && (
                        <button
                            type="button"
                            onClick={destroy}
                            className="pill h-11 w-full cursor-pointer border-2 border-hot text-hot hover:bg-hot hover:text-white"
                        >
                            <Trash2 size={16} aria-hidden /> Delete project
                        </button>
                    )}
                </aside>
            </form>
        </AdminLayout>
    );
}
