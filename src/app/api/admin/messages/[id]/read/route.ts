import { eq } from 'drizzle-orm';
import { z } from 'zod';

import { db } from '@/db';
import { messages } from '@/db/schema';
import { requireUser } from '@/lib/auth';
import { done, input, notFound, positiveId, route } from '@/lib/http';
import { checkbox } from '@/lib/validation';

const ReadState = z.object({ is_read: checkbox.default(false) });

export const PUT = route<{ id: string }>(async (request, { params }) => {
    await requireUser();
    const id = positiveId((await params).id);
    const { is_read } = await input(request, ReadState);

    const updated = await db().update(messages).set({ is_read }).where(eq(messages.id, id)).returning();
    if (updated.length === 0) throw notFound();

    return done();
});
