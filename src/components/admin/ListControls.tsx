'use client';

import { router } from '@/lib/inertia';
import { ArrowDown, ArrowUp } from 'lucide-react';

export function MoveButtons({
    url,
    label,
    first,
    last,
}: {
    url: string;
    label: string;
    first: boolean;
    last: boolean;
}) {
    const move = (direction: 'up' | 'down') => router.put(url, { direction }, { preserveScroll: true });

    return (
        <div className="flex flex-col">
            <button
                type="button"
                onClick={() => move('up')}
                disabled={first}
                aria-label={`Move ${label} up`}
                className="grid size-7 cursor-pointer place-items-center rounded-full hover:bg-grey disabled:opacity-25"
            >
                <ArrowUp size={15} />
            </button>
            <button
                type="button"
                onClick={() => move('down')}
                disabled={last}
                aria-label={`Move ${label} down`}
                className="grid size-7 cursor-pointer place-items-center rounded-full hover:bg-grey disabled:opacity-25"
            >
                <ArrowDown size={15} />
            </button>
        </div>
    );
}

export type PublishState = 'draft' | 'scheduled' | 'published';

const STATE_STYLES: Record<PublishState, string> = {
    published: 'bg-ink text-paper',
    scheduled: 'bg-hot text-white',
    draft: 'border-2 border-ink',
};

export function StateBadge({ state }: { state: PublishState }) {
    return (
        <span
            className={`rounded-full px-3 py-1 text-[0.75rem] font-bold tracking-wide uppercase ${STATE_STYLES[state]}`}
        >
            {state}
        </span>
    );
}

export function confirmDelete(url: string, label: string, options: { preserveScroll?: boolean } = {}) {
    if (window.confirm(`Delete “${label}”? This cannot be undone.`)) {
        router.delete(url, options);
    }
}

export function localNow() {
    const now = new Date();
    now.setMinutes(now.getMinutes() - now.getTimezoneOffset());
    return now.toISOString().slice(0, 16);
}
