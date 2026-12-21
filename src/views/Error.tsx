'use client';

import { PublicLayout } from '@/layouts/PublicLayout';
import { Link } from '@/lib/inertia';

interface Props {
    error: {
        status: number;
        message: string;
    };
}

const copy: Record<number, { title: string; body: string }> = {
    404: { title: 'Page not found', body: 'This page doesn’t exist or has moved.' },
    500: { title: 'Something broke', body: 'An error on my side — try again in a moment.' },
};

export default function Error({ error }: Props) {
    const text = copy[error.status] ?? { title: error.message, body: '' };

    return (
        <PublicLayout>
            <section aria-labelledby="error-title" className="container-page pt-section">
                <p className="section-label">Error {error.status}</p>
                <h1 id="error-title" className="section-title mt-4">
                    {text.title}
                    <span className="text-accent">.</span>
                </h1>
                {text.body && <p className="mt-6 max-w-prose text-large text-muted">{text.body}</p>}
                <Link href="/" className="btn-primary mt-12">
                    Back to home
                </Link>
            </section>
        </PublicLayout>
    );
}
