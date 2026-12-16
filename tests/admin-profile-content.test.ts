import { asc } from 'drizzle-orm';
import { beforeEach, describe, expect, it } from 'vitest';

import { PUT as moveExperience } from '@/app/api/admin/experiences/[id]/position/route';
import { DELETE as deleteExperience, PUT as updateExperience } from '@/app/api/admin/experiences/[id]/route';
import { POST as createExperience } from '@/app/api/admin/experiences/route';
import { PUT as moveSkill } from '@/app/api/admin/skills/[id]/position/route';
import { POST as createSkill } from '@/app/api/admin/skills/route';
import { experiences, skills } from '@/db/schema';

import { testDb } from './support/db';
import { createExperience as makeExperience, createSkill as makeSkill, createUser } from './support/factories';
import { actingAs, call } from './support/http';

const experience = (overrides: Record<string, unknown> = {}) => ({
    role: 'Assistant Analyst',
    organization: 'BRI',
    location: '',
    start_date: '2026-07-01',
    end_date: '',
    description: '- Built reports',
    ...overrides,
});

describe('admin experiences and skills', () => {
    beforeEach(async () => actingAs(await createUser()));

    it('adds an experience at the end of the list with blanks stored as null', async () => {
        await makeExperience({ sort_order: 0 });

        const { json } = await call(createExperience, { body: experience() });

        expect(json).toEqual({ redirect: '/admin/experiences', status: 'Experience added.' });
        const rows = await testDb().select().from(experiences).orderBy(asc(experiences.sort_order));
        expect(rows[1]).toMatchObject({ organization: 'BRI', location: null, end_date: null, sort_order: 1 });
    });

    it('refuses an end date before the start date', async () => {
        const { json } = await call(createExperience, { body: experience({ end_date: '2026-01-01' }) });

        expect(json.errors.end_date).toBe('The end date field must be a date after or equal to start date.');
    });

    it('updates and deletes an experience', async () => {
        const row = await makeExperience();
        const params = { id: String(row.id) };

        expect((await call(updateExperience, { params, body: experience({ role: 'Lead' }) })).json.status).toBe(
            'Experience saved.',
        );
        expect((await call(deleteExperience, { params })).json.status).toBe('Experience deleted.');
        expect(await testDb().select().from(experiences)).toHaveLength(0);
    });

    it('answers 404 for an id that is not a number', async () => {
        const { status } = await call(deleteExperience, { params: { id: 'abc' } });

        expect(status).toBe(404);
    });

    it('moves an experience down one place', async () => {
        const first = await makeExperience({ sort_order: 0 });
        const second = await makeExperience({ sort_order: 1 });

        await call(moveExperience, { params: { id: String(first.id) }, body: { direction: 'down' } });

        const order = await testDb().select().from(experiences).orderBy(asc(experiences.sort_order));
        expect(order.map((row) => row.id)).toEqual([second.id, first.id]);
    });

    it('validates the skill level range and category', async () => {
        const { json } = await call(createSkill, { body: { name: 'Rust', category: 'cooking', level: 9 } });

        expect(json.errors).toEqual({
            category: 'The selected category is invalid.',
            level: 'The level field must not be greater than 5.',
        });
    });

    it('moves a skill past skills of other categories to the next one in its own', async () => {
        const sql = await makeSkill({ name: 'SQL', category: 'data', sort_order: 0 });
        await makeSkill({ name: 'Laravel', category: 'backend', sort_order: 1 });
        await makeSkill({ name: 'Excel', category: 'data', sort_order: 2 });

        await call(moveSkill, { params: { id: String(sql.id) }, body: { direction: 'down' } });

        const order = await testDb().select().from(skills).orderBy(asc(skills.sort_order));
        expect(order.map((row) => row.name)).toEqual(['Excel', 'Laravel', 'SQL']);
    });
});
