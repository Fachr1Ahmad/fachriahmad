import { eq } from 'drizzle-orm';

import { db } from '@/db';
import { experiences } from '@/db/schema';
import { requireUser } from '@/lib/auth';
import { done, input, notFound, positiveId, route } from '@/lib/http';

import { ExperienceForm } from '../form';

type Params = { id: string };

export const PUT = route<Params>(async (request, { params }) => {
    await requireUser();
    const id = positiveId((await params).id);
    const form = await input(request, ExperienceForm);

    const updated = await db().update(experiences).set(form).where(eq(experiences.id, id)).returning();
    if (updated.length === 0) throw notFound();

    return done({ redirect: '/admin/experiences', status: 'Experience saved.' });
});

export const DELETE = route<Params>(async (_request, { params }) => {
    await requireUser();
    const id = positiveId((await params).id);

    const deleted = await db().delete(experiences).where(eq(experiences.id, id)).returning();
    if (deleted.length === 0) throw notFound();

    return done({ redirect: '/admin/experiences', status: 'Experience deleted.' });
});
