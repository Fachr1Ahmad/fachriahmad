import { count } from 'drizzle-orm';

import { db } from '@/db';
import { projects } from '@/db/schema';
import { requireUser } from '@/lib/auth';
import { done, input, route } from '@/lib/http';

import { ProjectForm, projectValues, syncGallery } from './form';

export const POST = route(async (request) => {
    await requireUser();
    const form = await input(request, ProjectForm);
    const values = await projectValues(form, null);

    const project = await db().transaction(async (tx) => {
        const [{ value: position }] = await tx.select({ value: count() }).from(projects);
        const [created] = await tx
            .insert(projects)
            .values({ ...values, sort_order: position })
            .returning();
        await syncGallery(tx, created.id, form.gallery);
        return created;
    });

    return done({ redirect: `/admin/projects/${project.slug}/edit`, status: 'Project created.' });
});
