import { sql } from 'drizzle-orm';
import {
    boolean,
    check,
    date,
    index,
    integer,
    jsonb,
    pgTable,
    serial,
    smallint,
    text,
    timestamp,
    unique,
    varchar,
} from 'drizzle-orm/pg-core';

const timestamps = {
    created_at: timestamp('created_at', { withTimezone: true }).notNull().defaultNow(),
    updated_at: timestamp('updated_at', { withTimezone: true })
        .notNull()
        .defaultNow()
        .$onUpdate(() => new Date()),
};

export const users = pgTable('users', {
    id: serial('id').primaryKey(),
    name: varchar('name', { length: 255 }).notNull(),
    email: varchar('email', { length: 255 }).notNull().unique(),
    password: varchar('password', { length: 255 }).notNull(),
    ...timestamps,
});

export const media = pgTable('media', {
    id: serial('id').primaryKey(),
    filename: varchar('filename', { length: 255 }).notNull(),
    url: varchar('url', { length: 1000 }).notNull().unique(),
    pathname: varchar('pathname', { length: 500 }).notNull(),
    mime: varchar('mime', { length: 100 }).notNull(),
    size: integer('size').notNull(),
    alt_text: varchar('alt_text', { length: 255 }),
    ...timestamps,
});

export const projects = pgTable(
    'projects',
    {
        id: serial('id').primaryKey(),
        title: varchar('title', { length: 255 }).notNull(),
        slug: varchar('slug', { length: 255 }).notNull().unique(),
        summary: text('summary').notNull(),
        body: text('body').notNull(),
        category: varchar('category', { length: 100 }).notNull(),
        tech_stack: jsonb('tech_stack').$type<string[]>().notNull().default([]),
        subtitle: varchar('subtitle', { length: 255 }),
        highlight: varchar('highlight', { length: 255 }),
        cover_label: varchar('cover_label', { length: 40 }),
        thumbnail_id: integer('thumbnail_id').references(() => media.id, { onDelete: 'set null' }),
        github_url: varchar('github_url', { length: 500 }),
        demo_url: varchar('demo_url', { length: 500 }),
        is_featured: boolean('is_featured').notNull().default(false),
        sort_order: integer('sort_order').notNull().default(0),
        published_at: timestamp('published_at', { withTimezone: true }),
        ...timestamps,
    },
    (table) => [
        index('projects_category_index').on(table.category),
        index('projects_is_featured_sort_order_index').on(table.is_featured, table.sort_order),
        index('projects_published_at_index').on(table.published_at),
    ],
);

export const projectMedia = pgTable(
    'project_media',
    {
        project_id: integer('project_id')
            .notNull()
            .references(() => projects.id, { onDelete: 'cascade' }),
        media_id: integer('media_id')
            .notNull()
            .references(() => media.id, { onDelete: 'cascade' }),
        sort_order: integer('sort_order').notNull().default(0),
    },
    (table) => [unique('project_media_project_id_media_id_unique').on(table.project_id, table.media_id)],
);

export type PostStatus = 'draft' | 'published';

export const posts = pgTable(
    'posts',
    {
        id: serial('id').primaryKey(),
        title: varchar('title', { length: 255 }).notNull(),
        slug: varchar('slug', { length: 255 }).notNull().unique(),
        excerpt: text('excerpt').notNull(),
        body: text('body').notNull(),
        cover_id: integer('cover_id').references(() => media.id, { onDelete: 'set null' }),
        status: varchar('status', { length: 20 }).$type<PostStatus>().notNull().default('draft'),
        published_at: timestamp('published_at', { withTimezone: true }),
        ...timestamps,
    },
    (table) => [
        index('posts_status_published_at_index').on(table.status, table.published_at),
        check('posts_status_check', sql`${table.status} in ('draft', 'published')`),
    ],
);

export const experiences = pgTable(
    'experiences',
    {
        id: serial('id').primaryKey(),
        role: varchar('role', { length: 255 }).notNull(),
        organization: varchar('organization', { length: 255 }).notNull(),
        location: varchar('location', { length: 255 }),
        start_date: date('start_date', { mode: 'string' }).notNull(),
        end_date: date('end_date', { mode: 'string' }),
        description: text('description').notNull(),
        sort_order: integer('sort_order').notNull().default(0),
        ...timestamps,
    },
    (table) => [index('experiences_sort_order_index').on(table.sort_order)],
);

export const SKILL_CATEGORIES = ['data', 'backend', 'frontend', 'tools'] as const;
export type SkillCategory = (typeof SKILL_CATEGORIES)[number];

export const skills = pgTable(
    'skills',
    {
        id: serial('id').primaryKey(),
        name: varchar('name', { length: 255 }).notNull(),
        category: varchar('category', { length: 20 }).$type<SkillCategory>().notNull(),
        note: varchar('note', { length: 255 }),
        level: smallint('level').notNull().default(3),
        sort_order: integer('sort_order').notNull().default(0),
        ...timestamps,
    },
    (table) => [
        index('skills_category_sort_order_index').on(table.category, table.sort_order),
        check('skills_category_check', sql`${table.category} in ('data', 'backend', 'frontend', 'tools')`),
        check('skills_level_min', sql`${table.level} >= 1`),
        check('skills_level_max', sql`${table.level} <= 5`),
    ],
);

export const messages = pgTable(
    'messages',
    {
        id: serial('id').primaryKey(),
        name: varchar('name', { length: 255 }).notNull(),
        email: varchar('email', { length: 255 }).notNull(),
        body: text('body').notNull(),
        is_read: boolean('is_read').notNull().default(false),
        ...timestamps,
    },
    (table) => [index('messages_is_read_created_at_index').on(table.is_read, table.created_at)],
);

/** Serverless instances share no memory, so rate-limit counters live in the database. */
export const rateLimits = pgTable('rate_limits', {
    key: varchar('key', { length: 255 }).primaryKey(),
    hits: integer('hits').notNull(),
    reset_at: timestamp('reset_at', { withTimezone: true }).notNull(),
});
