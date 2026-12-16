'use client';

import { useEffect, useState } from 'react';
import { ArrowDown, ArrowUp, Check, ImageIcon, X } from 'lucide-react';
import type { MediaItem } from '@/types';
import { MediaUpload } from './MediaUpload';

interface PickerProps {
    media: MediaItem[];
    selected: number[];
    multiple: boolean;
    title: string;
    onClose: () => void;
    onChange: (ids: number[]) => void;
}

function PickerDialog({ media, selected, multiple, title, onClose, onChange }: PickerProps) {
    useEffect(() => {
        const onKey = (event: KeyboardEvent) => event.key === 'Escape' && onClose();
        window.addEventListener('keydown', onKey);
        return () => window.removeEventListener('keydown', onKey);
    }, [onClose]);

    const toggle = (id: number) => {
        if (!multiple) {
            onChange([id]);
            onClose();
            return;
        }
        onChange(selected.includes(id) ? selected.filter((value) => value !== id) : [...selected, id]);
    };

    return (
        <div
            role="dialog"
            aria-modal="true"
            aria-label={title}
            className="fixed inset-0 z-50 grid place-items-center bg-black/60 p-4"
            onClick={onClose}
        >
            <div
                className="card-hard flex max-h-[85vh] w-full max-w-4xl flex-col rounded-lg bg-paper"
                onClick={(event) => event.stopPropagation()}
            >
                <div className="flex flex-wrap items-start justify-between gap-4 border-b-2 border-ink p-5">
                    <div>
                        <h2 className="caps text-h3">{title}</h2>
                        <p className="field-hint">
                            {multiple ? 'Pick in the order they should appear.' : 'Pick one image.'}
                        </p>
                    </div>
                    <div className="flex items-start gap-2">
                        <MediaUpload label="Upload" />
                        <button
                            type="button"
                            onClick={onClose}
                            className="pill h-10 cursor-pointer bg-ink px-4 text-paper"
                        >
                            {multiple ? 'Done' : <X size={16} aria-label="Close" />}
                        </button>
                    </div>
                </div>

                <div className="overflow-y-auto p-5">
                    {media.length === 0 ? (
                        <p className="text-mid">The library is empty. Upload an image to start.</p>
                    ) : (
                        <ul className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4">
                            {media.map((item) => {
                                const position = selected.indexOf(item.id);
                                const active = position !== -1;
                                return (
                                    <li key={item.id}>
                                        <button
                                            type="button"
                                            aria-pressed={active}
                                            onClick={() => toggle(item.id)}
                                            className={`relative block aspect-[4/3] w-full cursor-pointer overflow-hidden rounded-lg border-2 ${
                                                active
                                                    ? 'border-hot shadow-[4px_4px_0_0_var(--color-hot)]'
                                                    : 'border-ink'
                                            }`}
                                        >
                                            <img
                                                src={item.url}
                                                alt={item.alt_text ?? ''}
                                                loading="lazy"
                                                className="h-full w-full object-cover"
                                            />
                                            {active && (
                                                <span className="absolute top-2 right-2 grid size-7 place-items-center rounded-full bg-hot text-[0.8125rem] font-bold text-white">
                                                    {multiple ? position + 1 : <Check size={14} />}
                                                </span>
                                            )}
                                        </button>
                                        <p className="mt-1 truncate text-[0.75rem] text-mid">{item.filename}</p>
                                    </li>
                                );
                            })}
                        </ul>
                    )}
                </div>
            </div>
        </div>
    );
}

function Thumb({ item }: { item: MediaItem | undefined }) {
    return item ? (
        <img src={item.url} alt={item.alt_text ?? ''} className="h-full w-full object-cover" />
    ) : (
        <span className="grid h-full w-full place-items-center text-[0.75rem] text-mid">Missing</span>
    );
}

export function SingleImagePicker({
    media,
    value,
    onChange,
}: {
    media: MediaItem[];
    value: number | null;
    onChange: (id: number | null) => void;
}) {
    const [open, setOpen] = useState(false);
    const current = media.find((item) => item.id === value);

    return (
        <div className="mt-1.5 flex flex-wrap items-center gap-4">
            <div className="grid aspect-[4/3] w-40 place-items-center overflow-hidden rounded-lg border-2 border-ink bg-grey">
                {value ? <Thumb item={current} /> : <ImageIcon className="text-mid" aria-hidden />}
            </div>
            <div className="flex flex-wrap gap-2">
                <button
                    type="button"
                    onClick={() => setOpen(true)}
                    className="pill pill-outline h-10 cursor-pointer px-4"
                >
                    {value ? 'Change' : 'Choose image'}
                </button>
                {value && (
                    <button
                        type="button"
                        onClick={() => onChange(null)}
                        className="pill pill-outline h-10 cursor-pointer px-4"
                    >
                        Remove
                    </button>
                )}
            </div>
            {open && (
                <PickerDialog
                    media={media}
                    selected={value ? [value] : []}
                    multiple={false}
                    title="Choose thumbnail"
                    onClose={() => setOpen(false)}
                    onChange={(ids) => onChange(ids[0] ?? null)}
                />
            )}
        </div>
    );
}

export function GalleryPicker({
    media,
    value,
    onChange,
}: {
    media: MediaItem[];
    value: number[];
    onChange: (ids: number[]) => void;
}) {
    const [open, setOpen] = useState(false);

    const move = (index: number, offset: number) => {
        const next = [...value];
        const [item] = next.splice(index, 1);
        next.splice(index + offset, 0, item);
        onChange(next);
    };

    return (
        <div className="mt-1.5">
            {value.length > 0 && (
                <ol className="mb-3 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
                    {value.map((id, index) => (
                        <li key={id} className="overflow-hidden rounded-lg border-2 border-ink bg-paper">
                            <div className="aspect-[4/3] bg-grey">
                                <Thumb item={media.find((item) => item.id === id)} />
                            </div>
                            <div className="flex items-center justify-between gap-1 border-t-2 border-ink px-2 py-1">
                                <span className="text-[0.8125rem] font-semibold tabular-nums">{index + 1}</span>
                                <span className="flex gap-1">
                                    <button
                                        type="button"
                                        disabled={index === 0}
                                        onClick={() => move(index, -1)}
                                        aria-label="Move earlier"
                                        className="grid size-7 cursor-pointer place-items-center rounded-full hover:bg-grey disabled:opacity-30"
                                    >
                                        <ArrowUp size={14} />
                                    </button>
                                    <button
                                        type="button"
                                        disabled={index === value.length - 1}
                                        onClick={() => move(index, 1)}
                                        aria-label="Move later"
                                        className="grid size-7 cursor-pointer place-items-center rounded-full hover:bg-grey disabled:opacity-30"
                                    >
                                        <ArrowDown size={14} />
                                    </button>
                                    <button
                                        type="button"
                                        onClick={() => onChange(value.filter((other) => other !== id))}
                                        aria-label="Remove from gallery"
                                        className="grid size-7 cursor-pointer place-items-center rounded-full hover:bg-grey"
                                    >
                                        <X size={14} />
                                    </button>
                                </span>
                            </div>
                        </li>
                    ))}
                </ol>
            )}
            <button type="button" onClick={() => setOpen(true)} className="pill pill-outline h-10 cursor-pointer px-4">
                {value.length ? 'Edit gallery' : 'Add images'}
            </button>
            {open && (
                <PickerDialog
                    media={media}
                    selected={value}
                    multiple
                    title="Gallery images"
                    onClose={() => setOpen(false)}
                    onChange={onChange}
                />
            )}
        </div>
    );
}
