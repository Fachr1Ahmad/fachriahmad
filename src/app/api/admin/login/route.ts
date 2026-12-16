import { eq } from 'drizzle-orm';
import { z } from 'zod';

import { db } from '@/db';
import { users } from '@/db/schema';
import { startSession, verifyPassword } from '@/lib/auth';
import { clientIp, done, input, route } from '@/lib/http';
import { check, clear, hit, perMinute } from '@/lib/rate-limit';
import { checkbox, email, invalid } from '@/lib/validation';

const Login = z.object({
    email: email(),
    password: z.string({ error: 'The password field is required.' }).min(1, 'The password field is required.'),
    remember: checkbox.default(false),
});

const LIMIT = perMinute(5);

export const POST = route(async (request) => {
    const login = await input(request, Login);
    const key = `admin-login:${login.email}|${clientIp(request)}`;

    const retryAfter = await check(key, LIMIT);
    if (retryAfter !== null) {
        invalid({ email: `Too many sign-in attempts. Please try again in ${retryAfter} seconds.` });
    }

    const [user] = await db().select().from(users).where(eq(users.email, login.email));
    if (!user || !(await verifyPassword(login.password, user.password))) {
        await hit(key, LIMIT);
        invalid({ email: 'These credentials do not match our records.' });
    }

    await clear(key);
    await startSession(user.id, login.remember);

    return done({ redirect: '/admin' });
});
