import { SignJWT, jwtVerify } from 'jose';

export const SESSION_COOKIE = 'session';
export const SESSION_HOURS = 2;
export const REMEMBER_DAYS = 30;

function secret(): Uint8Array {
    const value = process.env.SESSION_SECRET;
    if (!value || value.length < 32) throw new Error('SESSION_SECRET must be set to at least 32 characters.');
    return new TextEncoder().encode(value);
}

export async function signSession(userId: number, remember: boolean): Promise<string> {
    return new SignJWT({})
        .setProtectedHeader({ alg: 'HS256' })
        .setSubject(String(userId))
        .setIssuedAt()
        .setExpirationTime(remember ? `${REMEMBER_DAYS}d` : `${SESSION_HOURS}h`)
        .sign(secret());
}

/** Returns the signed-in user's id, or `null` for a missing, forged or expired token. */
export async function verifySession(token: string | undefined): Promise<number | null> {
    if (!token) return null;

    try {
        const { payload } = await jwtVerify(token, secret(), { algorithms: ['HS256'] });
        const id = Number(payload.sub);
        return Number.isSafeInteger(id) ? id : null;
    } catch {
        return null;
    }
}
