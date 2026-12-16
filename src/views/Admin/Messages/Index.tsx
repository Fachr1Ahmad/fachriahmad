'use client';

import { Link } from '@/lib/inertia';
import { Mail, MailOpen, Trash2 } from 'lucide-react';
import { confirmDelete } from '@/components/admin/ListControls';
import { setRead } from '@/components/admin/messages';
import { AdminLayout } from '@/layouts/AdminLayout';
import type { Message } from '@/types';

const dateFormat = new Intl.DateTimeFormat('en-GB', {
    day: 'numeric',
    month: 'short',
    hour: '2-digit',
    minute: '2-digit',
});

export default function MessagesIndex({ messages, unread_only }: { messages: Message[]; unread_only: boolean }) {
    const filters = [
        { label: 'All', href: '/admin/messages', active: !unread_only },
        { label: 'Unread', href: '/admin/messages?unread=1', active: unread_only },
    ];

    return (
        <AdminLayout title="Inbox">
            <nav aria-label="Filter messages" className="mb-5 flex gap-2">
                {filters.map((filter) => (
                    <Link
                        key={filter.label}
                        href={filter.href}
                        aria-current={filter.active ? 'page' : undefined}
                        className={`pill h-9 px-4 text-[0.875rem] ${filter.active ? 'bg-ink text-paper' : 'pill-outline'}`}
                    >
                        {filter.label}
                    </Link>
                ))}
            </nav>

            {messages.length === 0 ? (
                <p className="text-mid">{unread_only ? 'All caught up.' : 'No messages yet.'}</p>
            ) : (
                <ul className="card-hard divide-y-2 divide-ink overflow-hidden rounded-lg bg-paper">
                    {messages.map((message) => (
                        <li
                            key={message.id}
                            className={`flex items-start gap-3 p-4 ${message.is_read ? '' : 'bg-hot/5'}`}
                        >
                            <span
                                className={`mt-2 size-2.5 shrink-0 rounded-full ${message.is_read ? '' : 'bg-hot'}`}
                                aria-hidden
                            />
                            <Link href={`/admin/messages/${message.id}`} className="group min-w-0 flex-1">
                                <span className="flex flex-wrap items-baseline gap-x-3">
                                    <span
                                        className={`group-hover:text-hot ${message.is_read ? 'font-medium' : 'font-bold'}`}
                                    >
                                        {message.name}
                                    </span>
                                    <span className="text-[0.875rem] text-mid">{message.email}</span>
                                    <span className="ml-auto text-[0.8125rem] text-mid tabular-nums">
                                        {dateFormat.format(new Date(message.created_at))}
                                    </span>
                                </span>
                                <span className="mt-1 line-clamp-2 text-[0.9375rem] text-mid">{message.body}</span>
                                {!message.is_read && <span className="sr-only">Unread.</span>}
                            </Link>
                            <div className="flex shrink-0 gap-1">
                                <button
                                    type="button"
                                    onClick={() => setRead(message, !message.is_read)}
                                    aria-label={`Mark message from ${message.name} ${message.is_read ? 'unread' : 'read'}`}
                                    className="grid size-9 cursor-pointer place-items-center rounded-full hover:bg-grey"
                                >
                                    {message.is_read ? <Mail size={16} /> : <MailOpen size={16} />}
                                </button>
                                <button
                                    type="button"
                                    onClick={() =>
                                        confirmDelete(
                                            `/admin/messages/${message.id}`,
                                            `the message from ${message.name}`,
                                            {
                                                preserveScroll: true,
                                            },
                                        )
                                    }
                                    aria-label={`Delete message from ${message.name}`}
                                    className="grid size-9 cursor-pointer place-items-center rounded-full text-hot hover:bg-hot hover:text-white"
                                >
                                    <Trash2 size={16} />
                                </button>
                            </div>
                        </li>
                    ))}
                </ul>
            )}
        </AdminLayout>
    );
}
