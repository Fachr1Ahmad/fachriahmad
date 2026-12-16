import { eq } from 'drizzle-orm';

import { db } from '@/db';
import { skills } from '@/db/schema';
import { requireUser } from '@/lib/auth';
import { done, input, notFound, positiveId, route } from '@/lib/http';

import { SkillForm } from '../form';

type Params = { id: string };

export const PUT = route<Params>(async (request, { params }) => {
    await requireUser();
    const id = positiveId((await params).id);
    const form = await input(request, SkillForm);

    const updated = await db().update(skills).set(form).where(eq(skills.id, id)).returning();
    if (updated.length === 0) throw notFound();

    return done({ redirect: '/admin/skills', status: 'Skill saved.' });
});

export const DELETE = route<Params>(async (_request, { params }) => {
    await requireUser();
    const id = positiveId((await params).id);

    const deleted = await db().delete(skills).where(eq(skills.id, id)).returning();
    if (deleted.length === 0) throw notFound();

    return done({ redirect: '/admin/skills', status: 'Skill deleted.' });
});
