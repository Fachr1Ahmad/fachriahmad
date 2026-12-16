import { asc } from 'drizzle-orm';
import { z } from 'zod';

import { db } from '@/db';
import { experiences } from '@/db/schema';
import { isoDate, optionalText, text } from '@/lib/validation';

export const ExperienceForm = z
    .object({
        role: text('role', { max: 255 }),
        organization: text('organization', { max: 255 }),
        location: optionalText('location', { max: 255 }),
        start_date: isoDate('start date'),
        end_date: z.preprocess((value) => (value === '' ? null : value), isoDate('end date').nullish()),
        description: text('description', { max: 20_000 }),
    })
    .refine((form) => !form.end_date || form.end_date >= form.start_date, {
        path: ['end_date'],
        message: 'The end date field must be a date after or equal to start date.',
    });

export const orderedExperiences = () =>
    db().select().from(experiences).orderBy(asc(experiences.sort_order), asc(experiences.id));
