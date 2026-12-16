import 'server-only';

import bcrypt from 'bcryptjs';
import { eq } from 'drizzle-orm';
import { cookies } from 'next/headers';
import { redirect } from 'next/navigation';
import { cache } from 'react';

import { db } from '@/db';
import { users } from '@/db/schema';

import { HttpError } from './http';
import { REMEMBER_DAYS, SESSION_COOKIE, signSession, verifySession } from './session';

export interface AuthUser {
    id: number;
    name: string;
    email: string;
}

export async function startSession(userId: number, remember: boolean): Promise<void> {
    const store = await cookies();
    store.set(SESSION_COOKIE, await signSession(userId, remember), {
        httpOnly: true,
        secure: process.env.NODE_ENV === 'production',
        sameSite: 'lax',
        path: '/',
        maxAge: remember ? REMEMBER_DAYS * 24 * 60 * 60 : undefined,
    });
}

export async function endSession(): Promise<void> {
    (await cookies()).delete(SESSION_COOKIE);
}

/** The signed-in admin for this request, looked up once however many components ask. */
export const currentUser = cache(async (): Promise<AuthUser | null> => {
    const id = await verifySession((await cookies()).get(SESSION_COOKIE)?.value);
    if (id === null) return null;

    const [user] = await db()
        .select({ id: users.id, name: users.name, email: users.email })
        .from(users)
        .where(eq(users.id, id));

    return user ?? null;
});

/** For API routes: answers 401 instead of rendering a page. */
export async function requireUser(): Promise<AuthUser> {
    const user = await currentUser();
    if (!user) throw new HttpError(401, 'Unauthenticated.');
    return user;
}

/** For admin pages: sends guests to the sign-in page. */
export async function requireAdmin(): Promise<AuthUser> {
    const user = await currentUser();
    if (!user) redirect('/admin/login');
    return user;
}

export function hashPassword(password: string): Promise<string> {
    return bcrypt.hash(password, 12);
}

/** Hashes from the Rust app use PHP's `$2y$` prefix, which is the same algorithm as `$2b$`. */
export function verifyPassword(password: string, hash: string): Promise<boolean> {
    return bcrypt.compare(password, hash.replace(/^\$2y\$/, '$2b$'));
}
