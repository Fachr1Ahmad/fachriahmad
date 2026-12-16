import { del } from '@vercel/blob';
import { eq } from 'drizzle-orm';
import { after } from 'next/server';
import { z } from 'zod';

import { db } from '@/db';
import { media } from '@/db/schema';
import { requireUser } from '@/lib/auth';
import { done, input, notFound, positiveId, route } from '@/lib/http';
import { optionalText } from '@/lib/validation';

type Params = { id: string };

const Details = z.object({ alt_text: optionalText('alt text', { max: 255 }) });

export const PUT = route<Params>(async (request, { params }) => {
    await requireUser();
    const id = positiveId((await params).id);
    const { alt_text } = await input(request, Details);

    const updated = await db().update(media).set({ alt_text }).where(eq(media.id, id)).returning();
    if (updated.length === 0) throw notFound();

    return done({ status: 'Alt text saved.' });
});

export const DELETE = route<Params>(async (_request, { params }) => {
    await requireUser();
    const id = positiveId((await params).id);

    const [deleted] = await db().delete(media).where(eq(media.id, id)).returning();
    if (!deleted) throw notFound();

    after(() => del(deleted.url));

    return done({ status: 'Image deleted.' });
});
