import { afterEach, beforeAll, beforeEach, vi } from 'vitest';

import { cookieJar } from './http';
import { migrateTestDb, resetTestDb } from './db';

vi.mock('@/db', async () => {
    const { testDb } = await import('./db');
    return { db: testDb };
});

vi.mock('next/headers', async () => {
    const { cookieJar } = await import('./http');
    return { cookies: async () => cookieJar };
});

// `after()` callbacks run right away and are awaited by `settle()`, so tests can see what they did.
vi.mock('next/server', async (importOriginal) => {
    const { pending } = await import('./http');
    return {
        ...(await importOriginal<typeof import('next/server')>()),
        after: (task: (() => unknown) | Promise<unknown>) => {
            pending.push(Promise.resolve(typeof task === 'function' ? task() : task));
        },
    };
});

vi.mock('@vercel/blob', () => ({ del: vi.fn(async () => {}) }));

beforeAll(migrateTestDb);

beforeEach(async () => {
    await resetTestDb();
    cookieJar.clear();
});

afterEach(() => {
    vi.restoreAllMocks();
});
