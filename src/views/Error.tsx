'use client';

import { SectionHeader } from '@/components/SectionHeader';
import { PublicLayout } from '@/layouts/PublicLayout';
import { Link } from '@/lib/inertia';

interface Props {
    error: {
        status: number;
        message: string;
    };
}

const copy: Record<number, { title: [string, string]; body: string }> = {
    404: { title: ['Page', 'missing.'], body: 'This page doesn’t exist or has moved.' },
    500: { title: ['Something', 'broke.'], body: 'An error on my side. Try again in a moment.' },
};

export default function Error({ error }: Props) {
    const text = copy[error.status] ?? { title: [error.message, '.'] as [string, string], body: '' };

    return (
        <PublicLayout>
            <section
                aria-labelledby="error-title"
                className="container-page flex min-h-svh flex-col justify-center py-section-sm"
            >
                <SectionHeader as="h1" id="error-title" label={`Error ${error.status}`} title={text.title} />
                {text.body && <p className="mt-12 max-w-prose text-large text-muted">{text.body}</p>}
                <Link href="/" className="btn-primary mt-12 w-fit">
                    Back home
                </Link>
            </section>
        </PublicLayout>
    );
}
