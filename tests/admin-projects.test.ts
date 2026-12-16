import { asc, eq } from 'drizzle-orm';
import { beforeEach, describe, expect, it } from 'vitest';

import { PUT as moveProject } from '@/app/api/admin/projects/[slug]/position/route';
import { DELETE as deleteProject, PUT as updateProject } from '@/app/api/admin/projects/[slug]/route';
import { POST as createProject } from '@/app/api/admin/projects/route';
import { editableProject } from '@/data/admin';
import { projectMedia, projects } from '@/db/schema';

import { testDb } from './support/db';
import { createMedia, createProject as makeProject, createUser } from './support/factories';
import { actingAs, call } from './support/http';

const form = (overrides: Record<string, unknown> = {}) => ({
    title: 'Sambal Shop',
    slug: '',
    summary: 'An online store for a family sambal business.',
    body: '## Overview',
    category: 'Full-Stack',
    tech_stack: ['Laravel', 'React'],
    gallery: [],
    is_featured: true,
    published_at: '2026-12-01T09:00',
    ...overrides,
});

describe('admin projects', () => {
    beforeEach(async () => actingAs(await createUser()));

    it('creates a project with a slug from the title and opens its edit page', async () => {
        const { json } = await call(createProject, { body: form() });

        expect(json).toEqual({ redirect: '/admin/projects/sambal-shop/edit', status: 'Project created.' });
        const [project] = await testDb().select().from(projects);
        expect(project).toMatchObject({ slug: 'sambal-shop', tech_stack: ['Laravel', 'React'], is_featured: true });
        // 09:00 in Jakarta is 02:00 UTC.
        expect(project.published_at?.toISOString()).toBe('2026-12-01T02:00:00.000Z');
    });

    it('numbers a generated slug that is already taken', async () => {
        await makeProject({ slug: 'sambal-shop' });

        const { json } = await call(createProject, { body: form() });

        expect(json.redirect).toBe('/admin/projects/sambal-shop-2/edit');
    });

    it('refuses a typed slug that another project uses', async () => {
        await makeProject({ slug: 'taken' });

        const { status, json } = await call(createProject, { body: form({ slug: 'taken' }) });

        expect(status).toBe(422);
        expect(json.errors.slug).toBe('The slug has already been taken.');
    });

    it('explains invalid fields', async () => {
        const { json } = await call(createProject, {
            body: form({ tech_stack: ['Laravel', 'Laravel'], github_url: 'not a url' }),
        });

        expect(json.errors).toMatchObject({
            tech_stack: 'The tech stack field has a duplicate value.',
            github_url: 'The github url field must be a valid URL.',
        });
    });

    it('rejects gallery images that are not in the media library', async () => {
        const { json } = await call(createProject, { body: form({ gallery: [999] }) });

        expect(json.errors['gallery.0']).toBe('The selected gallery item is invalid.');
    });

    it('saves the gallery in the order it was picked', async () => {
        const [a, b, c] = [await createMedia(), await createMedia(), await createMedia()];

        await call(createProject, { body: form({ gallery: [c.id, a.id, b.id], thumbnail_id: a.id }) });

        expect((await editableProject('sambal-shop'))?.gallery).toEqual([c.id, a.id, b.id]);
    });

    it('updates a project and keeps its own slug available to itself', async () => {
        const project = await makeProject({ slug: 'old-name' });
        const photo = await createMedia();

        const { json } = await call(updateProject, {
            params: { slug: 'old-name' },
            body: form({ title: 'New name', slug: 'old-name', gallery: [photo.id] }),
        });

        expect(json).toEqual({ redirect: '/admin/projects/old-name/edit', status: 'Project saved.' });
        const rows = await testDb().select().from(projectMedia).where(eq(projectMedia.project_id, project.id));
        expect(rows.map((row) => row.media_id)).toEqual([photo.id]);
    });

    it('answers 404 for a project that does not exist', async () => {
        const { status } = await call(updateProject, { params: { slug: 'missing' }, body: form() });

        expect(status).toBe(404);
    });

    it('deletes a project', async () => {
        await makeProject({ slug: 'doomed' });

        const { json } = await call(deleteProject, { params: { slug: 'doomed' } });

        expect(json).toEqual({ redirect: '/admin/projects', status: 'Project deleted.' });
        expect(await testDb().select().from(projects)).toHaveLength(0);
    });

    it('moves a project up one place', async () => {
        await makeProject({ slug: 'first', sort_order: 0 });
        await makeProject({ slug: 'second', sort_order: 1 });
        await makeProject({ slug: 'third', sort_order: 2 });

        await call(moveProject, { params: { slug: 'third' }, body: { direction: 'up' } });

        const order = await testDb().select().from(projects).orderBy(asc(projects.sort_order));
        expect(order.map((project) => project.slug)).toEqual(['first', 'third', 'second']);
    });

    it('leaves the first project in place when moved up', async () => {
        await makeProject({ slug: 'first', sort_order: 0 });
        await makeProject({ slug: 'second', sort_order: 1 });

        await call(moveProject, { params: { slug: 'first' }, body: { direction: 'up' } });

        const order = await testDb().select().from(projects).orderBy(asc(projects.sort_order));
        expect(order.map((project) => project.slug)).toEqual(['first', 'second']);
    });
});
