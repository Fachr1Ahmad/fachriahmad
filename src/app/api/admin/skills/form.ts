import { asc } from 'drizzle-orm';
import { z } from 'zod';

import { db } from '@/db';
import { SKILL_CATEGORIES, skills } from '@/db/schema';
import { choice, optionalText, text } from '@/lib/validation';

export const SkillForm = z.object({
    name: text('name', { max: 100 }),
    category: choice('category', SKILL_CATEGORIES),
    note: optionalText('note', { max: 255 }),
    level: z.coerce
        .number({ error: 'The level field is required.' })
        .int('The level field must be an integer.')
        .min(1, 'The level field must be at least 1.')
        .max(5, 'The level field must not be greater than 5.'),
});

export const orderedSkills = () => db().select().from(skills).orderBy(asc(skills.sort_order), asc(skills.id));
