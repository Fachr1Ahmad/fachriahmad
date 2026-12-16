'use client';

import { Link } from '@/lib/inertia';
import { ArrowLeft, Mail, MailOpen, Reply, Trash2 } from 'lucide-react';
import { confirmDelete } from '@/components/admin/ListControls';
import { setRead } from '@/components/admin/messages';
import { AdminLayout } from '@/layouts/AdminLayout';
import type { Message } from '@/types';

const dateFormat = new Intl.DateTimeFormat('en-GB', { dateStyle: 'full', timeStyle: 'short' });

export default function MessageShow({ message }: { message: Message }) {
    return (
        <AdminLayout
            title="Message"
            actions={
                <Link href="/admin/messages" className="pill pill-outline h-10 px-4">
                    <ArrowLeft size={16} aria-hidden /> Inbox
                </Link>
            }
        >
            <article className="card-hard max-w-3xl rounded-lg bg-paper p-5 md:p-8">
                <header className="border-b-[3px] border-ink pb-4">
                    <h2 className="caps text-h3">{message.name}</h2>
                    <p className="mt-1 text-mid">
                        <a
                            href={`mailto:${message.email}`}
                            className="font-semibold text-ink underline decoration-hot decoration-2 underline-offset-2"
                        >
                            {message.email}
                        </a>{' '}
                        · {dateFormat.format(new Date(message.created_at))}
                    </p>
                </header>
                <p className="mt-5 text-[1.0625rem] leading-relaxed whitespace-pre-line">{message.body}</p>
                <footer className="mt-8 flex flex-wrap gap-2">
                    <a
                        href={`mailto:${message.email}?subject=${encodeURIComponent('Re: your message')}`}
                        className="pill h-10 bg-hot px-4 text-white"
                    >
                        <Reply size={16} aria-hidden /> Reply by email
                    </a>
                    <button
                        type="button"
                        onClick={() => setRead(message, !message.is_read)}
                        className="pill pill-outline h-10 cursor-pointer px-4"
                    >
                        {message.is_read ? <Mail size={16} aria-hidden /> : <MailOpen size={16} aria-hidden />}
                        {message.is_read ? 'Mark unread' : 'Mark read'}
                    </button>
                    <button
                        type="button"
                        onClick={() =>
                            confirmDelete(`/admin/messages/${message.id}`, `the message from ${message.name}`)
                        }
                        className="pill h-10 cursor-pointer border-2 border-hot px-4 text-hot hover:bg-hot hover:text-white"
                    >
                        <Trash2 size={16} aria-hidden /> Delete
                    </button>
                </footer>
            </article>
        </AdminLayout>
    );
}
