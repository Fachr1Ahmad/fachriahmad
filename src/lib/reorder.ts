import 'server-only';

import { eq } from 'drizzle-orm';
import type { PgColumn, PgTable } from 'drizzle-orm/pg-core';
import { z } from 'zod';

import type { Db } from '@/db';

import { choice } from './validation';

export const Move = z.object({ direction: choice('direction', ['up', 'down']) });

interface Ordered {
    id: number;
    sort_order: number;
}

/** Writes `sort_order` from each row's new position, touching only the rows that moved. */
export async function renumber(
    tx: Pick<Db, 'update'>,
    table: PgTable & { id: PgColumn; sort_order: PgColumn },
    rows: Ordered[],
): Promise<void> {
    for (const [position, row] of rows.entries()) {
        if (row.sort_order !== position) {
            await tx.update(table).set({ sort_order: position }).where(eq(table.id, row.id));
        }
    }
}
