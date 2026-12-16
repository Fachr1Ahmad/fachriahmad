export interface Image {
    url: string;
    alt: string;
}

export interface ProjectCard {
    title: string;
    slug: string;
    summary: string;
    category: string;
    subtitle: string | null;
    highlight: string | null;
    cover_label: string | null;
    tech_stack: string[];
    year: string | null;
    thumbnail: Image | null;
    github_url: string | null;
    demo_url: string | null;
}

export interface ProjectDetail extends ProjectCard {
    body_html: string;
    gallery: Image[];
}

export interface ExperienceItem {
    id: number;
    role: string;
    organization: string;
    location: string | null;
    period: string;
    is_current: boolean;
    description_html: string;
}

export type SkillCategory = 'data' | 'backend' | 'frontend' | 'tools';

export interface Skill {
    id: number;
    name: string;
    category: SkillCategory;
    note: string | null;
    level: number;
    sort_order: number;
}

export interface AuthUser {
    name: string;
    email: string;
}

export interface SharedProps {
    name: string;
    status: string | null;
    auth: { user: AuthUser | null; unread_messages: number | null };
    [key: string]: unknown;
}

export interface Message {
    id: number;
    name: string;
    email: string;
    body: string;
    is_read: boolean;
    created_at: string;
    updated_at: string;
}

export interface MediaItem {
    id: number;
    url: string;
    filename: string;
    alt_text: string | null;
    mime: string;
    size: number;
    created_at: string;
}

export interface PostCard {
    title: string;
    slug: string;
    excerpt: string;
    published_at: string | null;
    date: string | null;
    reading_minutes: number;
    cover: Image | null;
}

export interface PostDetail extends PostCard {
    body_html: string;
}
