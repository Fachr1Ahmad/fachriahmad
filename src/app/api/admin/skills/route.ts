import { count } from 'drizzle-orm';

import { db } from '@/db';
import { skills } from '@/db/schema';
import { requireUser } from '@/lib/auth';
import { done, input, route } from '@/lib/http';

import { SkillForm } from './form';

export const POST = route(async (request) => {
    await requireUser();
    const form = await input(request, SkillForm);

    const [{ value: position }] = await db().select({ value: count() }).from(skills);
    await db()
        .insert(skills)
        .values({ ...form, sort_order: position });

    return done({ redirect: '/admin/skills', status: 'Skill added.' });
});
