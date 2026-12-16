import { after } from 'next/server';
import { z } from 'zod';

import { db } from '@/db';
import { messages, users } from '@/db/schema';
import { clientIp, done, input, route } from '@/lib/http';
import { notifyAdmins } from '@/lib/mail';
import { attempt, perHour } from '@/lib/rate-limit';
import { email, invalid, text } from '@/lib/validation';

const ContactForm = z.object({
    name: text('name', { max: 100 }),
    email: email(),
    body: text('message', { min: 10, max: 5000 }),
});

export const POST = route(async (request) => {
    const form = await input(request, ContactForm);

    // Answered as a field error rather than a bare 429 so the visitor sees it inside the form.
    const retryAfter = await attempt(`contact:${clientIp(request)}`, perHour(5));
    if (retryAfter !== null) {
        const minutes = Math.max(1, Math.ceil(retryAfter / 60));
        const wait = minutes === 1 ? 'a minute' : `${minutes} minutes`;
        invalid({ body: `You've sent a few messages already. Please try again in ${wait}.` });
    }

    const [message] = await db().insert(messages).values(form).returning();

    // Sent after the response, so the visitor never waits on the email provider.
    after(async () => {
        const admins = await db().select({ email: users.email }).from(users);
        await notifyAdmins(
            admins.map((admin) => admin.email),
            message,
        );
    });

    return done({ status: 'Message sent — thank you!' });
});
