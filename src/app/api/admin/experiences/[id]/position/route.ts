import { db } from '@/db';
import { experiences } from '@/db/schema';
import { requireUser } from '@/lib/auth';
import { done, input, notFound, positiveId, route } from '@/lib/http';
import { moveItem } from '@/lib/ordering';
import { Move, renumber } from '@/lib/reorder';

import { orderedExperiences } from '../../form';

export const PUT = route<{ id: string }>(async (request, { params }) => {
    await requireUser();
    const id = positiveId((await params).id);
    const { direction } = await input(request, Move);

    const rows = await orderedExperiences();
    if (!rows.some((row) => row.id === id)) throw notFound();

    await db().transaction((tx) =>
        renumber(
            tx,
            experiences,
            moveItem(rows, (row) => row.id === id, direction),
        ),
    );

    return done();
});
