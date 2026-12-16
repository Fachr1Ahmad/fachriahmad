import 'server-only';

import { asc, count, desc, eq } from 'drizzle-orm';

import { db } from '@/db';
import { experiences, media, messages, posts, projectMedia, projects, skills, type PostStatus } from '@/db/schema';
import { formatLocalTime, iso } from '@/lib/dates';
import type { MediaItem, Message, Skill } from '@/types';

import { projectIsPublished } from './public';

export type PublishState = 'draft' | 'scheduled' | 'published';

const isFuture = (at: Date | null) => at !== null && at.getTime() > Date.now();

export function projectState(publishedAt: Date | null): PublishState {
    if (publishedAt === null) return 'draft';
    return isFuture(publishedAt) ? 'scheduled' : 'published';
}

export function postState(status: PostStatus, publishedAt: Date | null): PublishState {
    if (status === 'draft') return 'draft';
    return isFuture(publishedAt) ? 'scheduled' : 'published';
}

const total = async (query: Promise<{ value: number }[]>) => (await query)[0].value;

function message(row: typeof messages.$inferSelect): Message {
    return { ...row, created_at: iso(row.created_at), updated_at: iso(row.updated_at) };
}

export async function dashboard() {
    const [
        projectCount,
        publishedProjects,
        postCount,
        draftPosts,
        experienceCount,
        skillCount,
        mediaCount,
        unread,
        recent,
    ] = await Promise.all([
        total(db().select({ value: count() }).from(projects)),
        total(db().select({ value: count() }).from(projects).where(projectIsPublished())),
        total(db().select({ value: count() }).from(posts)),
        total(db().select({ value: count() }).from(posts).where(eq(posts.status, 'draft'))),
        total(db().select({ value: count() }).from(experiences)),
        total(db().select({ value: count() }).from(skills)),
        total(db().select({ value: count() }).from(media)),
        unreadCount(),
        db().select().from(messages).orderBy(desc(messages.created_at), desc(messages.id)).limit(5),
    ]);

    return {
        counts: {
            projects: projectCount,
            published_projects: publishedProjects,
            posts: postCount,
            draft_posts: draftPosts,
            experiences: experienceCount,
            skills: skillCount,
            media: mediaCount,
            unread_messages: unread,
        },
        recent_messages: recent.map(message),
    };
}

export const unreadCount = () => total(db().select({ value: count() }).from(messages).where(eq(messages.is_read, false)));

export async function mediaLibrary(): Promise<MediaItem[]> {
    const rows = await db().select().from(media).orderBy(desc(media.id));

    return rows.map((row) => ({
        id: row.id,
        url: row.url,
        filename: row.filename,
        alt_text: row.alt_text,
        mime: row.mime,
        size: row.size,
        created_at: iso(row.created_at),
    }));
}

export async function projectRows() {
    const rows = await db()
        .select({ project: projects, thumbnail_url: media.url })
        .from(projects)
        .leftJoin(media, eq(media.id, projects.thumbnail_id))
        .orderBy(asc(projects.sort_order), asc(projects.id));

    return rows.map(({ project, thumbnail_url }) => ({
        id: project.id,
        title: project.title,
        slug: project.slug,
        category: project.category,
        is_featured: project.is_featured,
        status: projectState(project.published_at),
        published_at: iso(project.published_at),
        thumbnail_url,
        updated_at: iso(project.updated_at),
    }));
}

export async function editableProject(slug: string) {
    const [project] = await db().select().from(projects).where(eq(projects.slug, slug));
    if (!project) return null;

    const gallery = await db()
        .select({ id: projectMedia.media_id })
        .from(projectMedia)
        .where(eq(projectMedia.project_id, project.id))
        .orderBy(asc(projectMedia.sort_order));

    return {
        slug: project.slug,
        title: project.title,
        summary: project.summary,
        body: project.body,
        category: project.category,
        tech_stack: project.tech_stack,
        subtitle: project.subtitle,
        highlight: project.highlight,
        cover_label: project.cover_label,
        thumbnail_id: project.thumbnail_id,
        gallery: gallery.map(({ id }) => id),
        github_url: project.github_url,
        demo_url: project.demo_url,
        is_featured: project.is_featured,
        published_at: formatLocalTime(project.published_at),
        status: projectState(project.published_at),
    };
}

export async function projectCategories(): Promise<string[]> {
    const rows = await db().selectDistinct({ category: projects.category }).from(projects).orderBy(projects.category);
    return rows.map(({ category }) => category);
}

export async function postRows() {
    const rows = await db().select().from(posts).orderBy(desc(posts.created_at), desc(posts.id));

    return rows.map((post) => ({
        id: post.id,
        title: post.title,
        slug: post.slug,
        state: postState(post.status, post.published_at),
        published_at: iso(post.published_at),
        updated_at: iso(post.updated_at),
    }));
}

export async function editablePost(slug: string) {
    const [post] = await db().select().from(posts).where(eq(posts.slug, slug));
    if (!post) return null;

    return {
        title: post.title,
        slug: post.slug,
        excerpt: post.excerpt,
        body: post.body,
        cover_id: post.cover_id,
        status: post.status,
        published_at: formatLocalTime(post.published_at),
        state: postState(post.status, post.published_at),
    };
}

export async function editableExperience(id: number) {
    const [experience] = await db().select().from(experiences).where(eq(experiences.id, id));
    if (!experience) return null;

    const { role, organization, location, start_date, end_date, description } = experience;
    return { id, role, organization, location, start_date, end_date, description };
}

export async function editableSkill(id: number): Promise<Skill | null> {
    const [skill] = await db().select().from(skills).where(eq(skills.id, id));
    if (!skill) return null;

    const { name, category, note, level, sort_order } = skill;
    return { id, name, category, note, level, sort_order };
}

export async function inbox(unreadOnly: boolean): Promise<Message[]> {
    const rows = await db()
        .select()
        .from(messages)
        .where(unreadOnly ? eq(messages.is_read, false) : undefined)
        .orderBy(desc(messages.created_at), desc(messages.id));

    return rows.map(message);
}

export async function findMessage(id: number): Promise<Message | null> {
    const [row] = await db().select().from(messages).where(eq(messages.id, id));
    return row ? message(row) : null;
}
