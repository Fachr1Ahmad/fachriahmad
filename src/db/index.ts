import { drizzle, type PostgresJsDatabase } from 'drizzle-orm/postgres-js';
import postgres from 'postgres';

import * as schema from './schema';

export type Db = PostgresJsDatabase<typeof schema>;

const globalForDb = globalThis as unknown as { db?: Db };

function connect(): Db {
    const url = process.env.DATABASE_URL;
    if (!url) throw new Error('DATABASE_URL is not set.');

    // Neon's pooled endpoint runs PgBouncer in transaction mode, which can't keep prepared statements.
    // The local PGlite server feeds every connection into one backend, so it needs a pool of one.
    const client = postgres(url, { prepare: false, max: Number(process.env.DATABASE_POOL_MAX ?? 5) });
    return drizzle(client, { schema });
}

/** One client per server instance, created on first use so builds without a database still compile. */
export function db(): Db {
    globalForDb.db ??= connect();
    return globalForDb.db;
}
