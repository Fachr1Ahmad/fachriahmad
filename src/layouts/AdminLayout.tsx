'use client';

import { useEffect, useState, type ReactNode } from 'react';
import { Link, usePage } from '@/lib/inertia';
import {
    ArrowUpRight,
    Briefcase,
    FolderKanban,
    Images,
    Inbox,
    LayoutDashboard,
    LogOut,
    Newspaper,
    Sparkles,
    X,
} from 'lucide-react';
import type { SharedProps } from '@/types';

const nav = [
    { name: 'Dashboard', href: '/admin', Icon: LayoutDashboard },
    { name: 'Projects', href: '/admin/projects', Icon: FolderKanban },
    { name: 'Posts', href: '/admin/posts', Icon: Newspaper },
    { name: 'Experiences', href: '/admin/experiences', Icon: Briefcase },
    { name: 'Skills', href: '/admin/skills', Icon: Sparkles },
    { name: 'Inbox', href: '/admin/messages', Icon: Inbox },
    { name: 'Media', href: '/admin/media', Icon: Images },
];

function StatusToast({ status }: { status: string | null }) {
    const [visible, setVisible] = useState(Boolean(status));

    useEffect(() => {
        setVisible(Boolean(status));
        if (!status) return;
        const timer = window.setTimeout(() => setVisible(false), 4000);
        return () => window.clearTimeout(timer);
    }, [status]);

    if (!status || !visible) return null;

    return (
        <div
            role="status"
            className="card-hard fixed right-4 bottom-4 z-50 flex items-center gap-3 rounded-lg bg-ink py-3 pr-3 pl-4 font-semibold text-paper [--hard:var(--color-hot)]"
        >
            {status}
            <button
                type="button"
                onClick={() => setVisible(false)}
                aria-label="Dismiss"
                className="grid size-7 cursor-pointer place-items-center rounded-full hover:bg-white/15"
            >
                <X size={14} />
            </button>
        </div>
    );
}

export function AdminLayout({ title, actions, children }: { title: string; actions?: ReactNode; children: ReactNode }) {
    const { url, props } = usePage<SharedProps>();
    const user = props.auth.user;
    const unread = props.auth.unread_messages ?? 0;
    const path = url.split(/[?#]/)[0];

    return (
        <div className="min-h-screen bg-grey/40 lg:grid lg:grid-cols-[16rem_1fr]">
            <aside className="on-dark bg-night text-white lg:sticky lg:top-0 lg:h-screen">
                <div className="flex items-center justify-between gap-4 px-5 py-4 lg:flex-col lg:items-stretch lg:py-6">
                    <Link href="/admin" className="caps text-[1.25rem] leading-none">
                        <span className="text-hot">///</span> CMS
                    </Link>
                    <nav aria-label="Admin" className="no-scrollbar flex gap-1 overflow-x-auto lg:mt-8 lg:flex-col">
                        {nav.map(({ name, href, Icon }) => {
                            const active = href === '/admin' ? path === '/admin' : path.startsWith(href);
                            return (
                                <Link
                                    key={href}
                                    href={href}
                                    aria-current={active ? 'page' : undefined}
                                    className={`flex items-center gap-3 rounded-full px-4 py-2 text-[0.9375rem] font-semibold transition-colors ${
                                        active
                                            ? 'bg-hot text-white'
                                            : 'text-white/75 hover:bg-white/10 hover:text-white'
                                    }`}
                                >
                                    <Icon size={18} aria-hidden />
                                    <span className="hidden lg:inline">{name}</span>
                                    {href === '/admin/messages' && unread > 0 && (
                                        <span className="ml-auto rounded-full bg-paper px-2 text-[0.75rem] font-bold text-ink tabular-nums">
                                            {unread}
                                            <span className="sr-only"> unread</span>
                                        </span>
                                    )}
                                </Link>
                            );
                        })}
                    </nav>
                </div>
                <div className="hidden border-t border-white/15 px-5 py-5 lg:absolute lg:inset-x-0 lg:bottom-0 lg:block">
                    {user && (
                        <p className="truncate text-[0.875rem]">
                            <span className="block font-semibold">{user.name}</span>
                            <span className="text-white/60">{user.email}</span>
                        </p>
                    )}
                </div>
            </aside>

            <div className="min-w-0">
                <header className="flex flex-wrap items-center justify-between gap-4 border-b-2 border-ink bg-paper px-5 py-4 md:px-8">
                    <h1 className="caps text-[clamp(1.5rem,1.2rem+1vw,2rem)] leading-none">{title}</h1>
                    <div className="flex items-center gap-2">
                        {actions}
                        <a href="/" target="_blank" rel="noreferrer" className="pill pill-outline h-10 px-4">
                            View site <ArrowUpRight size={16} />
                        </a>
                        <Link
                            href="/admin/logout"
                            method="post"
                            as="button"
                            className="pill h-10 cursor-pointer bg-ink px-4 text-paper"
                        >
                            <LogOut size={16} aria-hidden /> Log out
                        </Link>
                    </div>
                </header>
                <main className="px-5 py-8 md:px-8">{children}</main>
                <StatusToast status={props.status} />
            </div>
        </div>
    );
}
