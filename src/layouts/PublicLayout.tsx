'use client';

import type { ReactNode } from 'react';
import { Footer } from '@/components/Footer';
import { Navigation } from '@/components/Navigation';

export function PublicLayout({ children, overHero = false }: { children: ReactNode; overHero?: boolean }) {
    return (
        <div className="min-h-screen">
            <a
                href="#main"
                className="sr-only z-[60] rounded-full bg-hot px-4 py-2 font-semibold text-white focus:not-sr-only focus:fixed focus:top-3 focus:left-3"
            >
                Skip to content
            </a>
            <Navigation overHero={overHero} />
            <main id="main">{children}</main>
            <Footer />
        </div>
    );
}
