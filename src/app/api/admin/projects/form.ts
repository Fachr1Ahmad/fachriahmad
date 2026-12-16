import { asc, eq, inArray, ne } from 'drizzle-orm';
import { z } from 'zod';

import { db, type Db } from '@/db';
import { media, projectMedia, projects } from '@/db/schema';
import { parseLocalTime } from '@/lib/dates';
import { uniqueSlug } from '@/lib/slug';
import {
    checkbox,
    invalid,
    optionalId,
    optionalLocalTime,
    optionalSlug,
    optionalText,
    optionalUrl,
    text,
    type FieldErrors,
} from '@/lib/validation';

const distinct = (label: string) => (items: unknown[]) => new Set(items).size === items.length || `The ${label} field has a duplicate value.`;

export const ProjectForm = z.object({
    title: text('title', { max: 255 }),
    slug: optionalSlug(),
    summary: text('summary', { max: 1000 }),
    body: text('body', { max: 100_000 }),
    category: text('category', { max: 100 }),
    tech_stack: z
        .array(text('tech stack item', { max: 50 }))
        .max(20, 'The tech stack field must not have more than 20 items.')
        .default([])
        .superRefine((items, ctx) => {
            const result = distinct('tech stack')(items);
            if (result !== true) ctx.addIssue({ code: 'custom', message: result });
        }),
    subtitle: optionalText('subtitle', { max: 255 }),
    highlight: optionalText('highlight', { max: 255 }),
    cover_label: optionalText('cover label', { max: 40 }),
    thumbnail_id: optionalId('thumbnail'),
    gallery: z
        .array(z.coerce.number().int())
        .max(30, 'The gallery field must not have more than 30 items.')
        .default([])
        .superRefine((items, ctx) => {
            const result = distinct('gallery')(items);
            if (result !== true) ctx.addIssue({ code: 'custom', message: result });
        }),
    github_url: optionalUrl('github url'),
    demo_url: optionalUrl('demo url'),
    is_featured: checkbox.default(false),
    published_at: optionalLocalTime('publish date'),
});

type Form = z.output<typeof ProjectForm>;

/** Checks what the schema can't, then turns the form into the row to store. `except` is the project being edited. */
export async function projectValues(form: Form, except: number | null) {
    const others = await db()
        .select({ slug: projects.slug })
        .from(projects)
        .where(except === null ? undefined : ne(projects.id, except));
    const taken = new Set(others.map(({ slug }) => slug));

    const errors: FieldErrors = {};
    if (form.slug && taken.has(form.slug)) errors.slug = 'The slug has already been taken.';

    const referenced = [...new Set([...form.gallery, ...(form.thumbnail_id === null ? [] : [form.thumbnail_id])])];
    const existing = new Set(
        referenced.length === 0
            ? []
            : (await db().select({ id: media.id }).from(media).where(inArray(media.id, referenced))).map(({ id }) => id),
    );
    if (form.thumbnail_id !== null && !existing.has(form.thumbnail_id)) {
        errors.thumbnail_id = 'The selected thumbnail is invalid.';
    }
    form.gallery.forEach((id, index) => {
        if (!existing.has(id)) errors[`gallery.${index}`] ??= 'The selected gallery item is invalid.';
    });

    if (Object.keys(errors).length > 0) invalid(errors);

    return {
        title: form.title,
        slug: form.slug ?? uniqueSlug(form.title, 'project', taken),
        summary: form.summary,
        body: form.body,
        category: form.category,
        tech_stack: form.tech_stack,
        subtitle: form.subtitle,
        highlight: form.highlight,
        cover_label: form.cover_label,
        thumbnail_id: form.thumbnail_id,
        github_url: form.github_url,
        demo_url: form.demo_url,
        is_featured: form.is_featured,
        published_at: parseLocalTime(form.published_at),
    };
}

/** Replaces the project's gallery with `mediaIds`, in that order. */
export async function syncGallery(tx: Pick<Db, 'delete' | 'insert'>, projectId: number, mediaIds: number[]) {
    await tx.delete(projectMedia).where(eq(projectMedia.project_id, projectId));
    if (mediaIds.length === 0) return;

    await tx
        .insert(projectMedia)
        .values(mediaIds.map((media_id, sort_order) => ({ project_id: projectId, media_id, sort_order })));
}

export const projectBySlug = async (slug: string) =>
    (await db().select({ id: projects.id }).from(projects).where(eq(projects.slug, slug)))[0] ?? null;

export const orderedProjects = () =>
    db().select().from(projects).orderBy(asc(projects.sort_order), asc(projects.id));
