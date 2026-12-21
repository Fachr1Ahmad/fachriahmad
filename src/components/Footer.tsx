'use client';

import { ArrowUp } from 'lucide-react';

import { profile } from '@/data/content';

export function Footer() {
    return (
        <footer className="border-t border-edge">
            <div className="container-page flex flex-col gap-4 py-8 md:flex-row md:items-center md:justify-between">
                <p className="text-small text-muted">
                    © {new Date().getFullYear()} {profile.name} · Built with React
                </p>
                <a
                    href="#main"
                    onClick={(event) => {
                        event.preventDefault();
                        window.scrollTo({ top: 0 });
                        document.getElementById('main')?.focus({ preventScroll: true });
                    }}
                    className="text-link"
                >
                    Back to top <ArrowUp size={20} aria-hidden />
                </a>
            </div>
        </footer>
    );
}
