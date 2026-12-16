import { hashPassword } from '@/lib/auth';
import * as schema from '@/db/schema';

import { testDb } from './db';

let sequence = 0;
const next = () => ++sequence;

const db = testDb;

export async function createUser(overrides: Partial<typeof schema.users.$inferInsert> = {}) {
    const n = next();
    const [user] = await db()
        .insert(schema.users)
        .values({
            name: 'Fachri Ahmad',
            email: `admin${n}@example.com`,
            password: await hashPassword('correct horse battery'),
            ...overrides,
        })
        .returning();
    return user;
}

export async function createMedia(overrides: Partial<typeof schema.media.$inferInsert> = {}) {
    const n = next();
    const [row] = await db()
        .insert(schema.media)
        .values({
            filename: `photo-${n}.jpg`,
            url: `https://store.public.blob.vercel-storage.com/media/photo-${n}.jpg`,
            pathname: `media/photo-${n}.jpg`,
            mime: 'image/jpeg',
            size: 120_000,
            alt_text: `Photo ${n}`,
            ...overrides,
        })
        .returning();
    return row;
}

export const yesterday = () => new Date(Date.now() - 24 * 60 * 60 * 1000);
export const tomorrow = () => new Date(Date.now() + 24 * 60 * 60 * 1000);

export async function createProject(overrides: Partial<typeof schema.projects.$inferInsert> = {}) {
    const n = next();
    const [row] = await db()
        .insert(schema.projects)
        .values({
            title: `Project ${n}`,
            slug: `project-${n}`,
            summary: 'A short summary.',
            body: 'Body text.',
            category: 'Data',
            tech_stack: ['Laravel'],
            ...overrides,
        })
        .returning();
    return row;
}

export async function createPost(overrides: Partial<typeof schema.posts.$inferInsert> = {}) {
    const n = next();
    const [row] = await db()
        .insert(schema.posts)
        .values({ title: `Post ${n}`, slug: `post-${n}`, excerpt: 'Excerpt.', body: 'Body text.', ...overrides })
        .returning();
    return row;
}

export async function createExperience(overrides: Partial<typeof schema.experiences.$inferInsert> = {}) {
    const n = next();
    const [row] = await db()
        .insert(schema.experiences)
        .values({
            role: 'Analyst',
            organization: `Company ${n}`,
            start_date: '2025-01-01',
            description: 'Did things.',
            ...overrides,
        })
        .returning();
    return row;
}

export async function createSkill(overrides: Partial<typeof schema.skills.$inferInsert> = {}) {
    const n = next();
    const [row] = await db()
        .insert(schema.skills)
        .values({ name: `Skill ${n}`, category: 'tools', level: 3, ...overrides })
        .returning();
    return row;
}

export async function createMessage(overrides: Partial<typeof schema.messages.$inferInsert> = {}) {
    const n = next();
    const [row] = await db()
        .insert(schema.messages)
        .values({ name: `Visitor ${n}`, email: `visitor${n}@example.com`, body: 'Hello there, nice site!', ...overrides })
        .returning();
    return row;
}
