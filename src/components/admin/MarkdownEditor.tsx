'use client';

import { useEffect, useState } from 'react';

interface Props {
    id: string;
    value: string;
    onChange: (value: string) => void;
    invalid?: boolean;
    rows?: number;
}

/** Previews through the server so the editor shows exactly the sanitized HTML visitors get. */
export function MarkdownEditor({ id, value, onChange, invalid, rows = 18 }: Props) {
    const [tab, setTab] = useState<'write' | 'preview'>('write');
    const [html, setHtml] = useState('');
    const [loading, setLoading] = useState(false);

    useEffect(() => {
        if (tab !== 'preview') return;

        const controller = new AbortController();
        setLoading(true);

        fetch('/api/admin/markdown-preview', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                Accept: 'application/json',
            },
            body: JSON.stringify({ markdown: value }),
            signal: controller.signal,
        })
            .then((response) => (response.ok ? response.json() : Promise.reject(response)))
            .then((data: { html: string }) => setHtml(data.html))
            .catch((error) => {
                if (error?.name !== 'AbortError') setHtml('<p><em>Preview failed. Try again.</em></p>');
            })
            .finally(() => setLoading(false));

        return () => controller.abort();
    }, [tab, value]);

    return (
        <div className="mt-1.5 overflow-hidden rounded-xl border-2 border-ink bg-paper">
            <div role="tablist" aria-label="Editor mode" className="flex border-b-2 border-ink">
                {(['write', 'preview'] as const).map((mode) => (
                    <button
                        key={mode}
                        type="button"
                        role="tab"
                        aria-selected={tab === mode}
                        onClick={() => setTab(mode)}
                        className={`cursor-pointer px-4 py-2 text-[0.875rem] font-semibold capitalize ${
                            tab === mode ? 'bg-ink text-paper' : 'hover:bg-grey'
                        }`}
                    >
                        {mode}
                    </button>
                ))}
                <span className="ml-auto self-center px-4 text-[0.75rem] text-mid">Markdown</span>
            </div>

            {tab === 'write' ? (
                <textarea
                    id={id}
                    value={value}
                    onChange={(event) => onChange(event.target.value)}
                    rows={rows}
                    aria-invalid={invalid}
                    aria-describedby={invalid ? `${id}-error` : undefined}
                    spellCheck
                    className="block w-full resize-y bg-paper p-4 font-mono text-[0.875rem] leading-relaxed outline-none"
                />
            ) : (
                <div className="min-h-[18rem] p-5" aria-live="polite" aria-busy={loading}>
                    {loading && !html ? (
                        <p className="text-mid">Rendering…</p>
                    ) : (
                        <div className="rich-text text-mid" dangerouslySetInnerHTML={{ __html: html }} />
                    )}
                </div>
            )}
        </div>
    );
}
