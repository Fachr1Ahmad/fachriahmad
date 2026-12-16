/**
 * One-off import of the Rust app's content: users, media, projects, posts, experiences, skills and messages.
 *
 *   npm run import:sqlite -- [path/to/database.sqlite] [path/to/storage/app/public]
 *
 * Images go to Vercel Blob when BLOB_READ_WRITE_TOKEN is set; without it they are copied into public/dev-media/
 * so the site can be previewed locally. Refuses to run into a database that already has projects.
 */
import { copyFile, mkdir, readFile } from 'node:fs/promises';
import { basename, dirname, extname, join, resolve } from 'node:path';
import { DatabaseSync } from 'node:sqlite';

import { put } from '@vercel/blob';
import { count, sql } from 'drizzle-orm';

import { db } from '../src/db';
import * as schema from '../src/db/schema';

type Row = Record<string, string | number | null>;

const sqlitePath = resolve(process.argv[2] ?? '../ahmad-port/storage/app/database.sqlite');
const storagePath = resolve(process.argv[3] ?? '../ahmad-port/storage/app/public');

const source = new DatabaseSync(sqlitePath, { readOnly: true });
const rows = (table: string) => source.prepare(`select * from ${table} order by rowid`).all() as Row[];

const text = (value: Row[string]) => (value === null ? null : String(value));
const date = (value: Row[string]) => (value === null ? null : new Date(String(value)));
const required = <T>(value: T | null, field: string): T => {
    if (value === null) throw new Error(`Missing ${field}`);
    return value;
};

async function storeImage(path: string, mime: string): Promise<{ url: string; pathname: string }> {
    const file = join(storagePath, path);

    if (process.env.BLOB_READ_WRITE_TOKEN) {
        const blob = await put(path, await readFile(file), { access: 'public', contentType: mime, addRandomSuffix: true });
        return { url: blob.url, pathname: blob.pathname };
    }

    const target = join('public', 'dev-media', path);
    await mkdir(dirname(target), { recursive: true });
    await copyFile(file, target);
    return { url: `/dev-media/${path}`, pathname: path };
}

async function main() {
    const [{ value: existing }] = await db().select({ value: count() }).from(schema.projects);
    if (existing > 0) throw new Error('The target database already has projects; import only into an empty one.');

    console.log(`Reading ${sqlitePath}`);
    if (!process.env.BLOB_READ_WRITE_TOKEN) {
        console.warn('BLOB_READ_WRITE_TOKEN is not set: copying images into public/dev-media for a local preview.');
    }

    const media: (typeof schema.media.$inferInsert)[] = [];
    for (const row of rows('media')) {
        const path = required(text(row.path), 'media.path');
        const mime = required(text(row.mime), 'media.mime');
        const stored = await storeImage(path, mime);
        console.log(`  image ${basename(path)} → ${stored.url}`);

        media.push({
            id: Number(row.id),
            filename: text(row.filename) ?? `image${extname(path)}`,
            ...stored,
            mime,
            size: Number(row.size),
            alt_text: text(row.alt_text),
            created_at: required(date(row.created_at), 'media.created_at'),
            updated_at: required(date(row.updated_at), 'media.updated_at'),
        });
    }

    const stamps = (row: Row) => ({
        created_at: required(date(row.created_at), 'created_at'),
        updated_at: required(date(row.updated_at), 'updated_at'),
    });

    await db().transaction(async (tx) => {
        const users = rows('users').map((row) => ({
            id: Number(row.id),
            name: String(row.name),
            email: String(row.email).toLowerCase(),
            password: String(row.password),
            ...stamps(row),
        }));
        if (users.length) await tx.insert(schema.users).values(users);
        if (media.length) await tx.insert(schema.media).values(media);

        const projects = rows('projects').map((row) => ({
            id: Number(row.id),
            title: String(row.title),
            slug: String(row.slug),
            summary: String(row.summary),
            body: String(row.body),
            category: String(row.category),
            tech_stack: JSON.parse(String(row.tech_stack ?? '[]')) as string[],
            subtitle: text(row.subtitle),
            highlight: text(row.highlight),
            cover_label: text(row.cover_label),
            thumbnail_id: row.thumbnail_id === null ? null : Number(row.thumbnail_id),
            github_url: text(row.github_url),
            demo_url: text(row.demo_url),
            is_featured: Number(row.is_featured) === 1,
            sort_order: Number(row.sort_order),
            published_at: date(row.published_at),
            ...stamps(row),
        }));
        if (projects.length) await tx.insert(schema.projects).values(projects);

        const gallery = rows('project_media').map((row) => ({
            project_id: Number(row.project_id),
            media_id: Number(row.media_id),
            sort_order: Number(row.sort_order),
        }));
        if (gallery.length) await tx.insert(schema.projectMedia).values(gallery);

        const posts = rows('posts').map((row) => ({
            id: Number(row.id),
            title: String(row.title),
            slug: String(row.slug),
            excerpt: String(row.excerpt),
            body: String(row.body),
            cover_id: row.cover_id === null ? null : Number(row.cover_id),
            status: String(row.status) as schema.PostStatus,
            published_at: date(row.published_at),
            ...stamps(row),
        }));
        if (posts.length) await tx.insert(schema.posts).values(posts);

        const experiences = rows('experiences').map((row) => ({
            id: Number(row.id),
            role: String(row.role),
            organization: String(row.organization),
            location: text(row.location),
            start_date: String(row.start_date).slice(0, 10),
            end_date: row.end_date === null ? null : String(row.end_date).slice(0, 10),
            description: String(row.description),
            sort_order: Number(row.sort_order),
            ...stamps(row),
        }));
        if (experiences.length) await tx.insert(schema.experiences).values(experiences);

        const skills = rows('skills').map((row) => ({
            id: Number(row.id),
            name: String(row.name),
            category: String(row.category) as schema.SkillCategory,
            note: text(row.note),
            level: Number(row.level),
            sort_order: Number(row.sort_order),
            ...stamps(row),
        }));
        if (skills.length) await tx.insert(schema.skills).values(skills);

        const messages = rows('messages').map((row) => ({
            id: Number(row.id),
            name: String(row.name),
            email: String(row.email),
            body: String(row.body),
            is_read: Number(row.is_read) === 1,
            ...stamps(row),
        }));
        if (messages.length) await tx.insert(schema.messages).values(messages);

        // Rows kept their old ids, so each serial sequence must continue after the highest one.
        for (const table of ['users', 'media', 'projects', 'posts', 'experiences', 'skills', 'messages']) {
            await tx.execute(
                sql.raw(
                    `select setval(pg_get_serial_sequence('${table}', 'id'), coalesce((select max(id) from ${table}), 0) + 1, false)`,
                ),
            );
        }

        console.log(
            `Imported ${users.length} users, ${media.length} images, ${projects.length} projects, ${posts.length} posts, ` +
                `${experiences.length} experiences, ${skills.length} skills and ${messages.length} messages.`,
        );
    });
}

main()
    .then(() => process.exit(0))
    .catch((error) => {
        console.error(error instanceof Error ? error.message : error);
        process.exit(1);
    });
