import { eq } from 'drizzle-orm';

import { db } from '@/db';
import { posts } from '@/db/schema';
import { requireUser } from '@/lib/auth';
import { done, input, notFound, route } from '@/lib/http';

import { PostForm, postBySlug, postValues } from '../form';

type Params = { slug: string };

export const PUT = route<Params>(async (request, { params }) => {
    await requireUser();
    const post = await postBySlug((await params).slug);
    if (!post) throw notFound();
    const form = await input(request, PostForm);

    const [saved] = await db()
        .update(posts)
        .set(await postValues(form, post.id))
        .where(eq(posts.id, post.id))
        .returning();

    return done({ redirect: `/admin/posts/${saved.slug}/edit`, status: 'Post saved.' });
});

export const DELETE = route<Params>(async (_request, { params }) => {
    await requireUser();
    const post = await postBySlug((await params).slug);
    if (!post) throw notFound();

    await db().delete(posts).where(eq(posts.id, post.id));

    return done({ redirect: '/admin/posts', status: 'Post deleted.' });
});
