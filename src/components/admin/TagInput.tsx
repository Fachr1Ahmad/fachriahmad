'use client';

import { useState } from 'react';
import { X } from 'lucide-react';

export function TagInput({
    id,
    value,
    onChange,
    invalid,
}: {
    id: string;
    value: string[];
    onChange: (tags: string[]) => void;
    invalid?: boolean;
}) {
    const [draft, setDraft] = useState('');

    const add = () => {
        const tags = draft
            .split(',')
            .map((tag) => tag.trim())
            .filter((tag) => tag && !value.some((existing) => existing.toLowerCase() === tag.toLowerCase()));
        if (tags.length) onChange([...value, ...tags]);
        setDraft('');
    };

    return (
        <div className="field-input flex flex-wrap items-center gap-2" aria-invalid={invalid}>
            {value.map((tag) => (
                <span
                    key={tag}
                    className="inline-flex items-center gap-1 rounded-full bg-ink py-1 pr-1.5 pl-3 text-[0.8125rem] font-semibold text-paper"
                >
                    {tag}
                    <button
                        type="button"
                        onClick={() => onChange(value.filter((other) => other !== tag))}
                        aria-label={`Remove ${tag}`}
                        className="grid size-5 cursor-pointer place-items-center rounded-full hover:bg-hot"
                    >
                        <X size={12} />
                    </button>
                </span>
            ))}
            <input
                id={id}
                value={draft}
                onChange={(event) => setDraft(event.target.value)}
                onKeyDown={(event) => {
                    if (event.key === 'Enter' || event.key === ',') {
                        event.preventDefault();
                        add();
                    } else if (event.key === 'Backspace' && !draft && value.length) {
                        onChange(value.slice(0, -1));
                    }
                }}
                onBlur={add}
                placeholder={value.length ? '' : 'React, Laravel, MySQL…'}
                className="min-w-[8rem] flex-1 bg-transparent outline-none"
            />
        </div>
    );
}
