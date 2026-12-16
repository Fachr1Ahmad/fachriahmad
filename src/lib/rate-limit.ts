import 'server-only';

import { eq, sql } from 'drizzle-orm';

import { db } from '@/db';
import { rateLimits } from '@/db/schema';

export interface Limit {
    max: number;
    seconds: number;
}

export const perMinute = (max: number): Limit => ({ max, seconds: 60 });
export const perHour = (max: number): Limit => ({ max, seconds: 60 * 60 });

/** `null` when the key may proceed, otherwise how many seconds until it may. */
type RetryAfter = number | null;

function secondsUntil(at: Date): number {
    return Math.max(1, Math.ceil((at.getTime() - Date.now()) / 1000));
}

/** Counts one hit against the key, starting a fresh window once the old one has passed. */
export async function hit(key: string, limit: Limit) {
    const [row] = await db()
        .insert(rateLimits)
        .values({ key, hits: 1, reset_at: new Date(Date.now() + limit.seconds * 1000) })
        .onConflictDoUpdate({
            target: rateLimits.key,
            set: {
                hits: sql`case when ${rateLimits.reset_at} <= now() then 1 else ${rateLimits.hits} + 1 end`,
                reset_at: sql`case when ${rateLimits.reset_at} <= now() then excluded.reset_at else ${rateLimits.reset_at} end`,
            },
        })
        .returning();

    return row;
}

/** Hits the key and reports whether this attempt went over the limit. */
export async function attempt(key: string, limit: Limit): Promise<RetryAfter> {
    const row = await hit(key, limit);
    return row.hits > limit.max ? secondsUntil(row.reset_at) : null;
}

/** Reports whether the key is already over the limit, without counting a hit. */
export async function check(key: string, limit: Limit): Promise<RetryAfter> {
    const [row] = await db().select().from(rateLimits).where(eq(rateLimits.key, key));
    if (!row || row.reset_at.getTime() <= Date.now() || row.hits < limit.max) return null;
    return secondsUntil(row.reset_at);
}

export async function clear(key: string): Promise<void> {
    await db().delete(rateLimits).where(eq(rateLimits.key, key));
}
