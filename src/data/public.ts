import 'server-only';

import { and, asc, desc, eq, isNotNull, lte } from 'drizzle-orm';
import { cache } from 'react';

import { db } from '@/db';
import { experiences, media, posts, projectMedia, projects, skills } from '@/db/schema';
import { dayMonthYear, iso, monthYear } from '@/lib/dates';
import { toSafeHtml } from '@/lib/markdown';
import type { ExperienceItem, Image, PostCard, PostDetail, ProjectCard, ProjectDetail, Skill } from '@/types';

const WORDS_PER_MINUTE = 220;

type MediaRow = typeof media.$inferSelect;
type ProjectRow = typeof projects.$inferSelect;
type PostRow = typeof posts.$inferSelect;

export const image = (row: MediaRow | null): Image | null => (row ? { url: row.url, alt: row.alt_text ?? '' } : null);

export const projectIsPublished = () => and(isNotNull(projects.published_at), lte(projects.published_at, new Date()));

export const postIsPublished = () =>
    and(eq(posts.status, 'published'), isNotNull(posts.published_at), lte(posts.published_at, new Date()));

function projectCard(project: ProjectRow, thumbnail: MediaRow | null): ProjectCard {
    return {
        title: project.title,
        slug: project.slug,
        summary: project.summary,
        category: project.category,
        subtitle: project.subtitle,
        highlight: project.highlight,
        cover_label: project.cover_label,
        tech_stack: project.tech_stack,
        year: project.published_at ? String(project.published_at.getUTCFullYear()) : null,
        thumbnail: image(thumbnail),
        github_url: project.github_url,
        demo_url: project.demo_url,
    };
}

function postCard(post: PostRow, cover: MediaRow | null): PostCard {
    const words = post.body.split(/\s+/).filter(Boolean).length;

    return {
        title: post.title,
        slug: post.slug,
        excerpt: post.excerpt,
        published_at: iso(post.published_at),
        date: post.published_at ? dayMonthYear(post.published_at) : null,
        reading_minutes: Math.max(1, Math.ceil(words / WORDS_PER_MINUTE)),
        cover: image(cover),
    };
}

async function publishedProjectsWhere(featuredOnly: boolean): Promise<ProjectCard[]> {
    const rows = await db()
        .select({ project: projects, thumbnail: media })
        .from(projects)
        .leftJoin(media, eq(media.id, projects.thumbnail_id))
        .where(featuredOnly ? and(projectIsPublished(), eq(projects.is_featured, true)) : projectIsPublished())
        .orderBy(asc(projects.sort_order), asc(projects.id));

    return rows.map(({ project, thumbnail }) => projectCard(project, thumbnail));
}

export const featuredProjects = () => publishedProjectsWhere(true);
export const publishedProjects = () => publishedProjectsWhere(false);

/** `null` for a missing, draft or scheduled project, so the page can answer 404. */
export const projectDetail = cache(async (slug: string): Promise<ProjectDetail | null> => {
    const [row] = await db()
        .select({ project: projects, thumbnail: media })
        .from(projects)
        .leftJoin(media, eq(media.id, projects.thumbnail_id))
        .where(and(eq(projects.slug, slug), projectIsPublished()));
    if (!row) return null;

    const gallery = await db()
        .select({ media })
        .from(projectMedia)
        .innerJoin(media, eq(media.id, projectMedia.media_id))
        .where(eq(projectMedia.project_id, row.project.id))
        .orderBy(asc(projectMedia.sort_order));

    return {
        ...projectCard(row.project, row.thumbnail),
        body_html: toSafeHtml(row.project.body),
        gallery: gallery.map(({ media }) => image(media)!),
    };
});

export async function experienceItems(): Promise<ExperienceItem[]> {
    const rows = await db().select().from(experiences).orderBy(asc(experiences.sort_order), asc(experiences.id));

    return rows.map((experience) => ({
        id: experience.id,
        role: experience.role,
        organization: experience.organization,
        location: experience.location,
        period: `${monthYear(experience.start_date)} — ${experience.end_date ? monthYear(experience.end_date) : 'Present'}`,
        is_current: experience.end_date === null,
        description_html: toSafeHtml(experience.description),
    }));
}

export async function allSkills(): Promise<Skill[]> {
    const rows = await db().select().from(skills).orderBy(asc(skills.sort_order), asc(skills.id));

    return rows.map(({ id, name, category, note, level, sort_order }) => ({ id, name, category, note, level, sort_order }));
}

export async function publishedPosts(): Promise<PostCard[]> {
    const rows = await db()
        .select({ post: posts, cover: media })
        .from(posts)
        .leftJoin(media, eq(media.id, posts.cover_id))
        .where(postIsPublished())
        .orderBy(desc(posts.published_at), desc(posts.id));

    return rows.map(({ post, cover }) => postCard(post, cover));
}

export const postDetail = cache(async (slug: string): Promise<PostDetail | null> => {
    const [row] = await db()
        .select({ post: posts, cover: media })
        .from(posts)
        .leftJoin(media, eq(media.id, posts.cover_id))
        .where(and(eq(posts.slug, slug), postIsPublished()));
    if (!row) return null;

    return { ...postCard(row.post, row.cover), body_html: toSafeHtml(row.post.body) };
});

/** Narrows the project list the way the `?category=` and `?tech=` filters ask, ignoring case. */
export function filterProjects(cards: ProjectCard[], filters: { category: string | null; tech: string | null }) {
    const same = (a: string, b: string) => a.toLowerCase() === b.toLowerCase();

    return cards.filter(
        (card) =>
            (filters.category === null || same(card.category, filters.category)) &&
            (filters.tech === null || card.tech_stack.some((tech) => same(tech, filters.tech!))),
    );
}
