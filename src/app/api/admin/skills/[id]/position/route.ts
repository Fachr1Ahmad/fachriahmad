import { db } from '@/db';
import { skills } from '@/db/schema';
import { requireUser } from '@/lib/auth';
import { done, input, notFound, positiveId, route } from '@/lib/http';
import { moveWithinLane } from '@/lib/ordering';
import { Move, renumber } from '@/lib/reorder';

import { orderedSkills } from '../../form';

/** Skills are shown per category, so a skill only trades places with the next skill of its own category. */
export const PUT = route<{ id: string }>(async (request, { params }) => {
    await requireUser();
    const id = positiveId((await params).id);
    const { direction } = await input(request, Move);

    const rows = await orderedSkills();
    const skill = rows.find((row) => row.id === id);
    if (!skill) throw notFound();

    const moved = moveWithinLane(
        rows,
        (row) => row.id === id,
        (row) => row.category === skill.category,
        direction,
    );
    await db().transaction((tx) => renumber(tx, skills, moved));

    return done();
});
