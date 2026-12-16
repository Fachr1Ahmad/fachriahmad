'use client';

import { useState } from 'react';
import { router } from '@/lib/inertia';
import { Check, Copy, Trash2 } from 'lucide-react';
import { MediaUpload } from '@/components/admin/MediaUpload';
import { AdminLayout } from '@/layouts/AdminLayout';
import type { MediaItem } from '@/types';

function formatSize(bytes: number) {
    return bytes >= 1_000_000 ? `${(bytes / 1_000_000).toFixed(1)} MB` : `${Math.max(1, Math.round(bytes / 1000))} KB`;
}

function MediaCard({ item }: { item: MediaItem }) {
    const [alt, setAlt] = useState(item.alt_text ?? '');
    const [copied, setCopied] = useState(false);
    const dirty = alt !== (item.alt_text ?? '');

    const save = () =>
        router.put(`/admin/media/${item.id}`, { alt_text: alt }, { preserveScroll: true, preserveState: true });

    const destroy = () => {
        if (window.confirm(`Delete ${item.filename}? Projects using it will lose this image.`)) {
            router.delete(`/admin/media/${item.id}`, { preserveScroll: true });
        }
    };

    const copyMarkdown = async () => {
        await navigator.clipboard.writeText(`![${alt || item.filename}](${item.url})`);
        setCopied(true);
        window.setTimeout(() => setCopied(false), 1500);
    };

    return (
        <li className="card-hard flex flex-col overflow-hidden rounded-lg bg-paper">
            <div className="aspect-[4/3] border-b-2 border-ink bg-grey">
                <img src={item.url} alt={item.alt_text ?? ''} loading="lazy" className="h-full w-full object-cover" />
            </div>
            <div className="flex flex-1 flex-col gap-3 p-4">
                <p className="truncate text-[0.875rem] font-semibold" title={item.filename}>
                    {item.filename}
                    <span className="ml-2 font-normal text-mid">{formatSize(item.size)}</span>
                </p>
                <div>
                    <label htmlFor={`alt-${item.id}`} className="field-label">
                        Alt text
                    </label>
                    <input
                        id={`alt-${item.id}`}
                        value={alt}
                        onChange={(event) => setAlt(event.target.value)}
                        onKeyDown={(event) => event.key === 'Enter' && dirty && save()}
                        placeholder="Describe the image"
                        className="field-input py-2 text-[0.875rem]"
                    />
                    {!item.alt_text && !dirty && <p className="field-hint">Missing alt text hurts accessibility.</p>}
                </div>
                <div className="mt-auto flex flex-wrap gap-2">
                    {dirty && (
                        <button
                            type="button"
                            onClick={save}
                            className="pill h-9 cursor-pointer bg-ink px-3 text-[0.875rem] text-paper"
                        >
                            Save
                        </button>
                    )}
                    <button
                        type="button"
                        onClick={copyMarkdown}
                        className="pill pill-outline h-9 cursor-pointer px-3 text-[0.875rem]"
                    >
                        {copied ? <Check size={14} aria-hidden /> : <Copy size={14} aria-hidden />}
                        {copied ? 'Copied' : 'Markdown'}
                    </button>
                    <button
                        type="button"
                        onClick={destroy}
                        aria-label={`Delete ${item.filename}`}
                        className="ml-auto grid size-9 cursor-pointer place-items-center rounded-full text-hot hover:bg-hot hover:text-white"
                    >
                        <Trash2 size={16} />
                    </button>
                </div>
            </div>
        </li>
    );
}

export default function MediaIndex({ media }: { media: MediaItem[] }) {
    return (
        <AdminLayout title="Media">
            <div className="card-hard mb-8 rounded-lg bg-paper p-5">
                <MediaUpload />
            </div>

            {media.length === 0 ? (
                <p className="text-mid">No images yet.</p>
            ) : (
                <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 2xl:grid-cols-4">
                    {media.map((item) => (
                        <MediaCard key={item.id} item={item} />
                    ))}
                </ul>
            )}
        </AdminLayout>
    );
}
