import { db } from '@/db';
import { projects } from '@/db/schema';
import { requireUser } from '@/lib/auth';
import { done, input, notFound, route } from '@/lib/http';
import { moveItem } from '@/lib/ordering';
import { Move, renumber } from '@/lib/reorder';

import { orderedProjects } from '../../form';

export const PUT = route<{ slug: string }>(async (request, { params }) => {
    await requireUser();
    const { slug } = await params;
    const { direction } = await input(request, Move);

    const rows = await orderedProjects();
    if (!rows.some((row) => row.slug === slug)) throw notFound();

    await db().transaction((tx) =>
        renumber(
            tx,
            projects,
            moveItem(rows, (row) => row.slug === slug, direction),
        ),
    );

    return done();
});
