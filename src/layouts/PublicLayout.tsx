'use client';

import { LazyMotion, MotionConfig, domAnimation } from 'framer-motion';
import type { ReactNode } from 'react';

import { Footer } from '@/components/Footer';
import { Navigation } from '@/components/Navigation';

export function PublicLayout({ children }: { children: ReactNode }) {
    return (
        <LazyMotion features={domAnimation} strict>
            <MotionConfig reducedMotion="user">
                <div className="site">
                    <a
                        href="#main"
                        className="btn-primary sr-only focus:not-sr-only focus:fixed focus:top-6 focus:left-6 focus:z-[60]"
                    >
                        Skip to content
                    </a>
                    <Navigation />
                    <main id="main" tabIndex={-1} className="flex flex-1 flex-col outline-none">
                        {children}
                    </main>
                    <Footer />
                </div>
            </MotionConfig>
        </LazyMotion>
    );
}
