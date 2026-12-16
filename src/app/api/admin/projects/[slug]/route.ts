import { eq } from 'drizzle-orm';

import { db } from '@/db';
import { projects } from '@/db/schema';
import { requireUser } from '@/lib/auth';
import { done, input, notFound, route } from '@/lib/http';

import { ProjectForm, projectBySlug, projectValues, syncGallery } from '../form';

type Params = { slug: string };

export const PUT = route<Params>(async (request, { params }) => {
    await requireUser();
    const project = await projectBySlug((await params).slug);
    if (!project) throw notFound();
    const form = await input(request, ProjectForm);
    const values = await projectValues(form, project.id);

    const saved = await db().transaction(async (tx) => {
        const [updated] = await tx.update(projects).set(values).where(eq(projects.id, project.id)).returning();
        await syncGallery(tx, project.id, form.gallery);
        return updated;
    });

    return done({ redirect: `/admin/projects/${saved.slug}/edit`, status: 'Project saved.' });
});

export const DELETE = route<Params>(async (_request, { params }) => {
    await requireUser();
    const project = await projectBySlug((await params).slug);
    if (!project) throw notFound();

    await db().delete(projects).where(eq(projects.id, project.id));

    return done({ redirect: '/admin/projects', status: 'Project deleted.' });
});
