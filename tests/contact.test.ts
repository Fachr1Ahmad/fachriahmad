import { describe, expect, it, vi } from 'vitest';

import { POST } from '@/app/api/messages/route';
import { messages } from '@/db/schema';

import { testDb } from './support/db';
import { createUser } from './support/factories';
import { call, settle } from './support/http';

const valid = { name: 'Dana', email: 'Dana@Example.com', body: 'I liked your reporting project a lot.' };

describe('contact form', () => {
    it('stores the message with a lowercased email and thanks the visitor', async () => {
        const { status, json } = await call(POST, { body: valid });

        expect(status).toBe(200);
        expect(json).toEqual({ status: 'Message sent — thank you!' });

        const [stored] = await testDb().select().from(messages);
        expect(stored).toMatchObject({ name: 'Dana', email: 'dana@example.com', is_read: false });
    });

    it('notifies every admin after answering', async () => {
        await createUser({ email: 'me@example.com' });
        const log = vi.spyOn(console, 'info').mockImplementation(() => {});

        await call(POST, { body: valid });
        await settle();

        expect(log).toHaveBeenCalledWith('[mail] New message from Dana → me@example.com');
    });

    it('explains each invalid field', async () => {
        const { status, json } = await call(POST, { body: { name: '', email: 'not-an-email', body: 'short' } });

        expect(status).toBe(422);
        expect(json.errors).toEqual({
            name: 'The name field is required.',
            email: 'The email field must be a valid email address.',
            body: 'The message field must be at least 10 characters.',
        });
        expect(await testDb().select().from(messages)).toHaveLength(0);
    });

    it('accepts five messages an hour from one visitor, then asks them to wait inside the form', async () => {
        for (let i = 0; i < 5; i++) {
            expect((await call(POST, { body: valid })).status).toBe(200);
        }

        const { status, json } = await call(POST, { body: valid });

        expect(status).toBe(422);
        expect(json.errors.body).toMatch(/^You've sent a few messages already\. Please try again in \d+ minutes\.$/);
        expect(await testDb().select().from(messages)).toHaveLength(5);
    });

    it('counts each visitor separately', async () => {
        for (let i = 0; i < 5; i++) await call(POST, { body: valid, ip: '198.51.100.1' });

        expect((await call(POST, { body: valid, ip: '198.51.100.2' })).status).toBe(200);
    });
});
