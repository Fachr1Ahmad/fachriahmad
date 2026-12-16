import { NextResponse, type NextRequest } from 'next/server';

import { SESSION_COOKIE, verifySession } from '@/lib/session';

const SAFE_METHODS = new Set(['GET', 'HEAD', 'OPTIONS']);

/** A browser always names the page a cross-site request came from; refuse writes that name another site. */
function isCrossSite(request: NextRequest): boolean {
    const origin = request.headers.get('origin');
    if (!origin) return false;

    try {
        return new URL(origin).host !== request.headers.get('host');
    } catch {
        return true;
    }
}

export async function proxy(request: NextRequest) {
    const { pathname } = request.nextUrl;

    if (pathname.startsWith('/api/')) {
        if (!SAFE_METHODS.has(request.method) && isCrossSite(request)) {
            return NextResponse.json({ message: 'Cross-site request refused.' }, { status: 403 });
        }
        return NextResponse.next();
    }

    // Optimistic check only: every admin page and API route still looks the user up itself.
    if (pathname !== '/admin/login') {
        const userId = await verifySession(request.cookies.get(SESSION_COOKIE)?.value);
        if (userId === null) return NextResponse.redirect(new URL('/admin/login', request.url));
    }

    return NextResponse.next();
}

export const config = {
    matcher: ['/admin/:path*', '/api/:path*'],
};
