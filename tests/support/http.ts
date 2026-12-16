import { SESSION_COOKIE, signSession } from '@/lib/session';

/** Stands in for `cookies()` from `next/headers`. */
class CookieJar {
    private values = new Map<string, string>();

    get(name: string) {
        const value = this.values.get(name);
        return value === undefined ? undefined : { name, value };
    }

    set(name: string, value: string) {
        this.values.set(name, value);
    }

    delete(name: string) {
        this.values.delete(name);
    }

    has(name: string) {
        return this.values.has(name);
    }

    clear() {
        this.values.clear();
    }
}

export const cookieJar = new CookieJar();

export const pending: Promise<unknown>[] = [];

/** Waits for the work handlers scheduled with `after()`. */
export async function settle() {
    await Promise.all(pending.splice(0));
}

export async function actingAs(user: { id: number }) {
    cookieJar.set(SESSION_COOKIE, await signSession(user.id, false));
}

type Handler<P> = (request: Request, context: { params: Promise<P> }) => Promise<Response>;

interface Call<P> {
    body?: unknown;
    params?: P;
    ip?: string;
}

/** Calls a Route Handler the way Next would, and decodes its JSON answer. */
export async function call<P = Record<string, never>>(handler: Handler<P>, { body, params, ip = '203.0.113.7' }: Call<P> = {}) {
    const request = new Request('http://localhost/api/test', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'x-forwarded-for': ip },
        body: JSON.stringify(body ?? {}),
    });

    const response = await handler(request, { params: Promise.resolve((params ?? {}) as P) });
    const json = await response.json();

    return { status: response.status, json };
}
