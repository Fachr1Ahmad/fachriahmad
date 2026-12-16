import { db } from '@/db';
import { posts } from '@/db/schema';
import { requireUser } from '@/lib/auth';
import { done, input, route } from '@/lib/http';

import { PostForm, postValues } from './form';

export const POST = route(async (request) => {
    await requireUser();
    const form = await input(request, PostForm);

    const [post] = await db()
        .insert(posts)
        .values(await postValues(form, null))
        .returning();

    return done({ redirect: `/admin/posts/${post.slug}/edit`, status: 'Post created.' });
});
