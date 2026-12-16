import { describe, expect, it } from 'vitest';

import { projectMedia } from '@/db/schema';
import {
    allSkills,
    experienceItems,
    featuredProjects,
    filterProjects,
    postDetail,
    projectDetail,
    publishedPosts,
    publishedProjects,
} from '@/data/public';

import { testDb } from './support/db';
import {
    createExperience,
    createMedia,
    createPost,
    createProject,
    createSkill,
    tomorrow,
    yesterday,
} from './support/factories';

describe('public projects', () => {
    it('lists only published projects, in the editor’s order', async () => {
        await createProject({ slug: 'second', sort_order: 1, published_at: yesterday() });
        await createProject({ slug: 'first', sort_order: 0, published_at: yesterday() });
        await createProject({ slug: 'draft', published_at: null });
        await createProject({ slug: 'scheduled', published_at: tomorrow() });

        expect((await publishedProjects()).map((card) => card.slug)).toEqual(['first', 'second']);
    });

    it('features only the published projects marked as featured', async () => {
        await createProject({ slug: 'featured', is_featured: true, published_at: yesterday() });
        await createProject({ slug: 'plain', published_at: yesterday() });
        await createProject({ slug: 'featured-draft', is_featured: true });

        expect((await featuredProjects()).map((card) => card.slug)).toEqual(['featured']);
    });

    it('shows a project with its thumbnail, gallery order and sanitized body', async () => {
        const thumb = await createMedia({ alt_text: 'Storefront' });
        const [a, b] = [await createMedia(), await createMedia()];
        const project = await createProject({
            slug: 'shop',
            thumbnail_id: thumb.id,
            body: '## Story\n\n<script>alert(1)</script>',
            published_at: new Date('2026-03-04T00:00:00Z'),
        });
        await testDb()
            .insert(projectMedia)
            .values([
                { project_id: project.id, media_id: b.id, sort_order: 0 },
                { project_id: project.id, media_id: a.id, sort_order: 1 },
            ]);

        const detail = await projectDetail('shop');

        expect(detail).toMatchObject({ year: '2026', thumbnail: { url: thumb.url, alt: 'Storefront' } });
        expect(detail?.gallery.map((image) => image.url)).toEqual([b.url, a.url]);
        expect(detail?.body_html).toContain('<h2>Story</h2>');
        expect(detail?.body_html).not.toContain('<script');
    });

    it('hides draft and scheduled projects from their own page', async () => {
        await createProject({ slug: 'draft' });
        await createProject({ slug: 'scheduled', published_at: tomorrow() });

        expect(await projectDetail('draft')).toBeNull();
        expect(await projectDetail('scheduled')).toBeNull();
    });

    it('filters by category and tech, ignoring case', async () => {
        await createProject({ slug: 'a', category: 'Data', tech_stack: ['Python'], published_at: yesterday() });
        await createProject({ slug: 'b', category: 'Full-Stack', tech_stack: ['Laravel'], published_at: yesterday() });
        const cards = await publishedProjects();

        expect(filterProjects(cards, { category: 'data', tech: null }).map((card) => card.slug)).toEqual(['a']);
        expect(filterProjects(cards, { category: null, tech: 'LARAVEL' }).map((card) => card.slug)).toEqual(['b']);
        expect(filterProjects(cards, { category: null, tech: null })).toHaveLength(2);
    });
});

describe('public blog', () => {
    it('lists published posts newest first with reading time and date', async () => {
        await createPost({
            slug: 'older',
            status: 'published',
            published_at: new Date('2026-12-01T00:00:00Z'),
            body: 'word '.repeat(500),
        });
        await createPost({ slug: 'newer', status: 'published', published_at: new Date('2026-12-07T10:00:00Z') });
        await createPost({ slug: 'draft', status: 'draft', published_at: yesterday() });
        await createPost({ slug: 'scheduled', status: 'published', published_at: tomorrow() });

        const posts = await publishedPosts();

        expect(posts.map((post) => post.slug)).toEqual(['newer', 'older']);
        expect(posts[0]).toMatchObject({ date: '7 Dec 2026', reading_minutes: 1 });
        expect(posts[1].reading_minutes).toBe(3);
    });

    it('hides a draft post from its own page', async () => {
        await createPost({ slug: 'secret', status: 'draft' });

        expect(await postDetail('secret')).toBeNull();
    });
});

describe('about', () => {
    it('describes experiences with a period and marks the current one', async () => {
        await createExperience({ start_date: '2026-07-01', end_date: null, description: '**Reports**' });
        await createExperience({ start_date: '2024-02-01', end_date: '2025-06-30' });

        const [current, past] = await experienceItems();

        expect(current).toMatchObject({ period: 'Jul 2026 — Present', is_current: true });
        expect(current.description_html).toContain('<strong>Reports</strong>');
        expect(past).toMatchObject({ period: 'Feb 2024 — Jun 2025', is_current: false });
    });

    it('lists skills in order', async () => {
        await createSkill({ name: 'B', sort_order: 1 });
        await createSkill({ name: 'A', sort_order: 0 });

        expect((await allSkills()).map((skill) => skill.name)).toEqual(['A', 'B']);
    });
});
