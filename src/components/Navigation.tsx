'use client';

import { AnimatePresence, m } from 'framer-motion';
import { Menu, X } from 'lucide-react';
import { usePathname } from 'next/navigation';
import { useEffect, useState } from 'react';

import { navLinks, profile } from '@/data/content';
import { Link } from '@/lib/inertia';
import { duration, ease } from '@/lib/motion';

export function Navigation() {
    const [open, setOpen] = useState(false);
    const pathname = usePathname();

    // Close the mobile menu after any navigation.
    useEffect(() => setOpen(false), [pathname]);

    useEffect(() => {
        if (!open) return;
        const close = () => setOpen(false);
        const onKey = (event: KeyboardEvent) => event.key === 'Escape' && close();
        const desktop = window.matchMedia('(min-width: 768px)');
        window.addEventListener('keydown', onKey);
        desktop.addEventListener('change', close);
        return () => {
            window.removeEventListener('keydown', onKey);
            desktop.removeEventListener('change', close);
        };
    }, [open]);

    return (
        <header className="sticky top-0 z-50 border-b border-edge bg-bg/80 backdrop-blur-md">
            <nav aria-label="Primary" className="container-page flex h-nav items-center justify-between">
                <Link href="/" className="inline-flex min-h-touch items-center text-large font-extrabold tracking-display">
                    {profile.name}
                    <span className="text-accent">.</span>
                </Link>

                <ul className="hidden items-center gap-8 md:flex">
                    {navLinks.map((link) => (
                        <li key={link.href}>
                            <Link
                                href={link.href}
                                className="inline-flex min-h-touch items-center text-small font-medium text-muted transition-colors duration-200 hover:text-fg"
                            >
                                {link.label}
                            </Link>
                        </li>
                    ))}
                    {profile.links.cv && (
                        <li>
                            <a href={profile.links.cv} download className="btn-primary">
                                Download CV
                            </a>
                        </li>
                    )}
                </ul>

                <button
                    type="button"
                    className="icon-btn md:hidden"
                    aria-expanded={open}
                    aria-controls="mobile-menu"
                    aria-label={open ? 'Close menu' : 'Open menu'}
                    onClick={() => setOpen((value) => !value)}
                >
                    {open ? <X size={20} aria-hidden /> : <Menu size={20} aria-hidden />}
                </button>
            </nav>

            <AnimatePresence>
                {open && (
                    <m.div
                        id="mobile-menu"
                        className="border-t border-edge md:hidden"
                        initial={{ opacity: 0, y: -8 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -8 }}
                        transition={{ duration: duration.fast, ease }}
                    >
                        <ul className="container-page flex flex-col gap-2 py-6">
                            {navLinks.map((link) => (
                                <li key={link.href}>
                                    <Link
                                        href={link.href}
                                        onClick={() => setOpen(false)}
                                        className="flex min-h-touch items-center text-large font-bold"
                                    >
                                        {link.label}
                                    </Link>
                                </li>
                            ))}
                            {profile.links.cv && (
                                <li className="pt-4">
                                    <a href={profile.links.cv} download className="btn-primary w-full">
                                        Download CV
                                    </a>
                                </li>
                            )}
                        </ul>
                    </m.div>
                )}
            </AnimatePresence>
        </header>
    );
}
