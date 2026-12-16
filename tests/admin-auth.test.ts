import { describe, expect, it } from 'vitest';

import { POST as login } from '@/app/api/admin/login/route';
import { POST as logout } from '@/app/api/admin/logout/route';
import { POST as createSkill } from '@/app/api/admin/skills/route';
import { currentUser } from '@/lib/auth';
import { SESSION_COOKIE } from '@/lib/session';

import { createUser } from './support/factories';
import { actingAs, call, cookieJar } from './support/http';

describe('admin sign-in', () => {
    it('signs the admin in with a lowercased email and sends them to the dashboard', async () => {
        const user = await createUser({ email: 'me@example.com' });

        const { status, json } = await call(login, {
            body: { email: 'ME@example.com', password: 'correct horse battery' },
        });

        expect(status).toBe(200);
        expect(json).toEqual({ redirect: '/admin' });
        expect(cookieJar.has(SESSION_COOKIE)).toBe(true);
        expect(await currentUser()).toMatchObject({ id: user.id, email: 'me@example.com' });
    });

    it('rejects a wrong password without a session', async () => {
        await createUser({ email: 'me@example.com' });

        const { status, json } = await call(login, { body: { email: 'me@example.com', password: 'nope' } });

        expect(status).toBe(422);
        expect(json.errors.email).toBe('These credentials do not match our records.');
        expect(cookieJar.has(SESSION_COOKIE)).toBe(false);
    });

    it('accepts password hashes carried over from the Rust app', async () => {
        // bcrypt of "password" with PHP's `$2y$` prefix, as Laravel writes it.
        await createUser({
            email: 'legacy@example.com',
            password: '$2y$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi',
        });

        const { status } = await call(login, { body: { email: 'legacy@example.com', password: 'password' } });

        expect(status).toBe(200);
    });

    it('locks out an email and IP after five failed attempts', async () => {
        await createUser({ email: 'me@example.com' });

        for (let i = 0; i < 5; i++) {
            await call(login, { body: { email: 'me@example.com', password: 'wrong' } });
        }
        const { json } = await call(login, { body: { email: 'me@example.com', password: 'correct horse battery' } });

        expect(json.errors.email).toMatch(/^Too many sign-in attempts\. Please try again in \d+ seconds\.$/);
        expect(cookieJar.has(SESSION_COOKIE)).toBe(false);
    });

    it('signs out and returns to the sign-in page', async () => {
        await actingAs(await createUser());

        const { json } = await call(logout);

        expect(json).toEqual({ redirect: '/admin/login' });
        expect(cookieJar.has(SESSION_COOKIE)).toBe(false);
    });

    it('answers 401 to guests on admin API routes', async () => {
        const { status } = await call(createSkill, { body: { name: 'Rust', category: 'backend', level: 4 } });

        expect(status).toBe(401);
    });

    it('treats a forged session cookie as a guest', async () => {
        cookieJar.set(SESSION_COOKIE, 'not-a-real-token');

        expect(await currentUser()).toBeNull();
    });
});
