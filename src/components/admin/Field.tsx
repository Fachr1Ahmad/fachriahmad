'use client';

import type { ReactNode } from 'react';

interface FieldProps {
    id: string;
    label: string;
    error?: string;
    hint?: ReactNode;
    children: ReactNode;
}

export function Field({ id, label, error, hint, children }: FieldProps) {
    return (
        <div>
            <label htmlFor={id} className="field-label">
                {label}
            </label>
            {children}
            {hint && !error && <p className="field-hint">{hint}</p>}
            {error && (
                <p id={`${id}-error`} className="field-error">
                    {error}
                </p>
            )}
        </div>
    );
}

export function slugify(text: string) {
    return text
        .normalize('NFKD')
        .replace(/[̀-ͯ]/g, '')
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, '-')
        .replace(/^-+|-+$/g, '');
}

/** Errors for list fields arrive as `tech_stack.2`; show the first one under the list. */
export function firstError(errors: Record<string, string | undefined>, field: string) {
    return errors[field] ?? Object.entries(errors).find(([key]) => key.startsWith(`${field}.`))?.[1];
}
