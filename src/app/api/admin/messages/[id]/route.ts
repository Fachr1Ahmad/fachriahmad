import { eq } from 'drizzle-orm';

import { db } from '@/db';
import { messages } from '@/db/schema';
import { requireUser } from '@/lib/auth';
import { done, notFound, positiveId, route } from '@/lib/http';

export const DELETE = route<{ id: string }>(async (_request, { params }) => {
    await requireUser();
    const id = positiveId((await params).id);

    const deleted = await db().delete(messages).where(eq(messages.id, id)).returning();
    if (deleted.length === 0) throw notFound();

    return done({ redirect: '/admin/messages', status: 'Message deleted.' });
});
