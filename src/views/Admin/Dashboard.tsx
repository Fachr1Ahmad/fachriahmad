'use client';

import { AdminLayout } from '@/layouts/AdminLayout';
import type { Message } from '@/types';

interface Counts {
    projects: number;
    published_projects: number;
    posts: number;
    draft_posts: number;
    experiences: number;
    skills: number;
    media: number;
    unread_messages: number;
}

interface Props {
    counts: Counts;
    recent_messages: Message[];
}

const dateFormat = new Intl.DateTimeFormat('en-GB', { day: 'numeric', month: 'short', year: 'numeric' });

export default function Dashboard({ counts, recent_messages }: Props) {
    const stats = [
        { label: 'Projects', value: counts.projects, note: `${counts.published_projects} published` },
        {
            label: 'Posts',
            value: counts.posts,
            note: `${counts.draft_posts} ${counts.draft_posts === 1 ? 'draft' : 'drafts'}`,
        },
        { label: 'Experiences', value: counts.experiences, note: 'Timeline entries' },
        { label: 'Skills', value: counts.skills, note: 'Across 4 lanes' },
        { label: 'Media', value: counts.media, note: 'Uploaded images' },
        { label: 'Unread', value: counts.unread_messages, note: 'Inbox messages', hot: true },
    ];

    return (
        <AdminLayout title="Dashboard">
            <ul className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
                {stats.map((stat) => (
                    <li
                        key={stat.label}
                        className={`card-hard rounded-lg p-5 ${stat.hot && stat.value > 0 ? 'bg-hot text-white' : 'bg-paper'}`}
                    >
                        <p className="eyebrow">{stat.label}</p>
                        <p className="caps mt-2 text-[3rem] leading-none tabular-nums">{stat.value}</p>
                        <p
                            className={`mt-1 text-[0.9375rem] ${stat.hot && stat.value > 0 ? 'text-white/85' : 'text-mid'}`}
                        >
                            {stat.note}
                        </p>
                    </li>
                ))}
            </ul>

            <section aria-labelledby="recent-title" className="card-hard mt-10 rounded-lg bg-paper p-5 md:p-6">
                <h2 id="recent-title" className="caps text-h3">
                    Latest messages
                </h2>
                {recent_messages.length === 0 ? (
                    <p className="mt-3 text-mid">No messages yet.</p>
                ) : (
                    <ul className="mt-4 border-t-[3px] border-ink">
                        {recent_messages.map((message) => (
                            <li
                                key={message.id}
                                className="flex flex-wrap items-baseline gap-x-4 gap-y-1 border-b border-line py-3"
                            >
                                <span className="font-semibold">
                                    {!message.is_read && (
                                        <span
                                            className="mr-2 inline-block size-2 rounded-full bg-hot"
                                            aria-label="Unread"
                                        />
                                    )}
                                    {message.name}
                                </span>
                                <span className="text-[0.875rem] text-mid">{message.email}</span>
                                <span className="ml-auto text-[0.875rem] tabular-nums text-mid">
                                    {dateFormat.format(new Date(message.created_at))}
                                </span>
                                <p className="w-full truncate text-[0.9375rem] text-mid">{message.body}</p>
                            </li>
                        ))}
                    </ul>
                )}
            </section>
        </AdminLayout>
    );
}
