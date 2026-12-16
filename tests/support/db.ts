import { PGlite } from '@electric-sql/pglite';
import { sql } from 'drizzle-orm';
import { drizzle } from 'drizzle-orm/pglite';
import { migrate } from 'drizzle-orm/pglite/migrator';

import type { Db } from '@/db';
import * as schema from '@/db/schema';

const client = new PGlite();
const database = drizzle(client, { schema });

/** A real Postgres in memory, migrated from the same `drizzle/` files production runs. */
export const testDb = () => database as unknown as Db;

export async function migrateTestDb() {
    await migrate(database, { migrationsFolder: 'drizzle' });
}

export async function resetTestDb() {
    await database.execute(
        sql`truncate table project_media, projects, posts, media, experiences, skills, messages, users, rate_limits restart identity cascade`,
    );
}
