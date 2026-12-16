import { del } from '@vercel/blob';
import { eq } from 'drizzle-orm';
import { beforeEach, describe, expect, it } from 'vitest';

import { DELETE as deleteMedia, PUT as updateMedia } from '@/app/api/admin/media/[id]/route';
import { POST as recordUploads } from '@/app/api/admin/media/route';
import { PUT as markRead } from '@/app/api/admin/messages/[id]/read/route';
import { DELETE as deleteMessage } from '@/app/api/admin/messages/[id]/route';
import { dashboard, inbox } from '@/data/admin';
import { media, messages } from '@/db/schema';

import { testDb } from './support/db';
import { createMedia, createMessage, createUser } from './support/factories';
import { actingAs, call, settle } from './support/http';

const uploaded = (n: number) => ({
    url: `https://store.public.blob.vercel-storage.com/media/new-${n}.jpg`,
    pathname: `media/new-${n}.jpg`,
    mime: 'image/jpeg',
    size: 50_000,
    filename: `holiday-${n}.jpg`,
});

describe('admin inbox', () => {
    beforeEach(async () => actingAs(await createUser()));

    it('marks a message read and unread', async () => {
        const message = await createMessage();
        const params = { id: String(message.id) };

        await call(markRead, { params, body: { is_read: true } });
        expect((await dashboard()).counts.unread_messages).toBe(0);

        await call(markRead, { params, body: { is_read: false } });
        expect((await inbox(true)).map((row) => row.id)).toEqual([message.id]);
    });

    it('deletes a message and returns to the inbox', async () => {
        const message = await createMessage();

        const { json } = await call(deleteMessage, { params: { id: String(message.id) } });

        expect(json).toEqual({ redirect: '/admin/messages', status: 'Message deleted.' });
        expect(await testDb().select().from(messages).where(eq(messages.id, message.id))).toHaveLength(0);
    });
});

describe('admin media', () => {
    beforeEach(async () => actingAs(await createUser()));

    it('records images uploaded to the blob store', async () => {
        const { json } = await call(recordUploads, { body: { files: [uploaded(1), uploaded(2)] } });

        expect(json).toEqual({ status: 'Uploaded 2 images.' });
        const rows = await testDb().select().from(media);
        expect(rows.map((row) => row.filename).sort()).toEqual(['holiday-1.jpg', 'holiday-2.jpg']);
    });

    it('refuses files that were not uploaded to the blob store', async () => {
        const { status, json } = await call(recordUploads, {
            body: { files: [{ ...uploaded(1), url: 'https://evil.example.com/x.jpg' }] },
        });

        expect(status).toBe(422);
        expect(json.errors['files.0.url']).toBe('The file must be uploaded to the media store.');
    });

    it('refuses non-images and files over 5 MB', async () => {
        const { json } = await call(recordUploads, {
            body: { files: [{ ...uploaded(1), mime: 'application/pdf' }, { ...uploaded(2), size: 6 * 1024 * 1024 }] },
        });

        expect(json.errors['files.0.mime']).toBe('The files field must be an image.');
        expect(json.errors['files.1.size']).toBe('The files field must not be greater than 5120 kilobytes.');
    });

    it('saves alt text, storing a blank one as null', async () => {
        const photo = await createMedia();

        await call(updateMedia, { params: { id: String(photo.id) }, body: { alt_text: '   ' } });

        const [row] = await testDb().select().from(media);
        expect(row.alt_text).toBeNull();
    });

    it('deletes an image from the library and the blob store', async () => {
        const photo = await createMedia();

        const { json } = await call(deleteMedia, { params: { id: String(photo.id) } });
        await settle();

        expect(json).toEqual({ status: 'Image deleted.' });
        expect(del).toHaveBeenCalledWith(photo.url);
        expect(await testDb().select().from(media)).toHaveLength(0);
    });
});
