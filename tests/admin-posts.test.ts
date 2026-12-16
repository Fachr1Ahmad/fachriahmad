import { beforeEach, describe, expect, it } from 'vitest';

import { DELETE as deletePost, PUT as updatePost } from '@/app/api/admin/posts/[slug]/route';
import { POST as createPost } from '@/app/api/admin/posts/route';
import { editablePost, postRows } from '@/data/admin';
import { posts } from '@/db/schema';

import { testDb } from './support/db';
import { createPost as makePost, createUser, tomorrow } from './support/factories';
import { actingAs, call } from './support/http';

const form = (overrides: Record<string, unknown> = {}) => ({
    title: 'Automating a monthly report',
    slug: '',
    excerpt: 'How I replaced a spreadsheet ritual.',
    body: 'Words.',
    cover_id: null,
    status: 'draft',
    published_at: '',
    ...overrides,
});

describe('admin posts', () => {
    beforeEach(async () => actingAs(await createUser()));

    it('creates a draft and opens its edit page', async () => {
        const { json } = await call(createPost, { body: form() });

        expect(json).toEqual({ redirect: '/admin/posts/automating-a-monthly-report/edit', status: 'Post created.' });
        const [post] = await testDb().select().from(posts);
        expect(post).toMatchObject({ status: 'draft', published_at: null });
    });

    it('publishes now when no date is given', async () => {
        const before = Date.now();

        await call(createPost, { body: form({ status: 'published' }) });

        const [post] = await testDb().select().from(posts);
        expect(post.published_at!.getTime()).toBeGreaterThanOrEqual(before - 1000);
    });

    it('shows a future publish date as scheduled', async () => {
        await call(createPost, { body: form({ status: 'published', published_at: '2099-01-01T08:00' }) });

        expect((await postRows())[0].state).toBe('scheduled');
        expect((await editablePost('automating-a-monthly-report'))?.published_at).toBe('2099-01-01T08:00');
    });

    it('rejects a cover that is not in the media library', async () => {
        const { json } = await call(createPost, { body: form({ cover_id: 42 }) });

        expect(json.errors.cover_id).toBe('The selected cover is invalid.');
    });

    it('follows a renamed slug to the new edit page', async () => {
        await makePost({ slug: 'old', status: 'published', published_at: tomorrow() });

        const { json } = await call(updatePost, { params: { slug: 'old' }, body: form({ slug: 'new' }) });

        expect(json).toEqual({ redirect: '/admin/posts/new/edit', status: 'Post saved.' });
    });

    it('deletes a post', async () => {
        await makePost({ slug: 'doomed' });

        const { json } = await call(deletePost, { params: { slug: 'doomed' } });

        expect(json).toEqual({ redirect: '/admin/posts', status: 'Post deleted.' });
        expect(await testDb().select().from(posts)).toHaveLength(0);
    });
});
