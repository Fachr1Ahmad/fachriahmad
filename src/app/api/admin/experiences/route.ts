import { count } from 'drizzle-orm';

import { db } from '@/db';
import { experiences } from '@/db/schema';
import { requireUser } from '@/lib/auth';
import { done, input, route } from '@/lib/http';

import { ExperienceForm } from './form';

export const POST = route(async (request) => {
    await requireUser();
    const form = await input(request, ExperienceForm);

    const [{ value: position }] = await db().select({ value: count() }).from(experiences);
    await db()
        .insert(experiences)
        .values({ ...form, sort_order: position });

    return done({ redirect: '/admin/experiences', status: 'Experience added.' });
});
