import { eq, ne } from 'drizzle-orm';
import { z } from 'zod';

import { db } from '@/db';
import { media, posts } from '@/db/schema';
import { parseLocalTime } from '@/lib/dates';
import { uniqueSlug } from '@/lib/slug';
import { choice, invalid, optionalId, optionalLocalTime, optionalSlug, text } from '@/lib/validation';

export const PostForm = z.object({
    title: text('title', { max: 255 }),
    slug: optionalSlug(),
    excerpt: text('excerpt', { max: 1000 }),
    body: text('body', { max: 200_000 }),
    cover_id: optionalId('cover'),
    status: choice('status', ['draft', 'published']),
    published_at: optionalLocalTime('publish date'),
});

type Form = z.output<typeof PostForm>;

/** Checks what the schema can't, then turns the form into the row to store. `except` is the post being edited. */
export async function postValues(form: Form, except: number | null) {
    const others = await db()
        .select({ slug: posts.slug })
        .from(posts)
        .where(except === null ? undefined : ne(posts.id, except));
    const taken = new Set(others.map(({ slug }) => slug));

    if (form.slug && taken.has(form.slug)) invalid({ slug: 'The slug has already been taken.' });

    if (form.cover_id !== null) {
        const [cover] = await db().select({ id: media.id }).from(media).where(eq(media.id, form.cover_id));
        if (!cover) invalid({ cover_id: 'The selected cover is invalid.' });
    }

    // Publishing without a date means "now"; a draft keeps whatever date was typed for later.
    const typed = parseLocalTime(form.published_at);
    const published_at = form.status === 'published' && typed === null ? new Date() : typed;

    return {
        title: form.title,
        slug: form.slug ?? uniqueSlug(form.title, 'post', taken),
        excerpt: form.excerpt,
        body: form.body,
        cover_id: form.cover_id,
        status: form.status,
        published_at,
    };
}

export const postBySlug = async (slug: string) =>
    (await db().select({ id: posts.id }).from(posts).where(eq(posts.slug, slug)))[0] ?? null;
