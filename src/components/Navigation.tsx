'use client';

import { AnimatePresence, m } from 'framer-motion';
import { Menu, Moon, Sun, X } from 'lucide-react';
import { usePathname } from 'next/navigation';
import { useEffect, useRef, useState, type KeyboardEvent } from 'react';

import { navLinks, profile } from '@/data/content';
import { Link } from '@/lib/inertia';
import { duration, fadeUp, stagger } from '@/lib/motion';
import { useTheme } from '@/lib/theme';

export function Navigation() {
    const [open, setOpen] = useState(false);
    const { theme, toggle } = useTheme();
    const menuButton = useRef<HTMLButtonElement>(null);
    const pathname = usePathname();

    // Close the menu after any navigation.
    useEffect(() => setOpen(false), [pathname]);

    function close() {
        setOpen(false);
        menuButton.current?.focus();
    }

    return (
        <>
            <header className="fixed inset-x-0 top-0 z-40">
                <nav aria-label="Primary" className="container-page flex items-center justify-between py-6">
                    <Link
                        href="/"
                        className="icon-btn font-mono text-label font-medium tracking-wide text-fg uppercase"
                    >
                        F.A<span className="sr-only"> — {profile.name}, home</span>
                    </Link>
                    <div className="flex items-center gap-3">
                        <button
                            type="button"
                            onClick={toggle}
                            aria-label={theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme'}
                            className="icon-btn text-fg"
                        >
                            {theme === 'dark' ? <Sun size={20} aria-hidden /> : <Moon size={20} aria-hidden />}
                        </button>
                        <button
                            ref={menuButton}
                            type="button"
                            onClick={() => setOpen(true)}
                            aria-label="Open menu"
                            aria-expanded={open}
                            aria-controls="site-menu"
                            className="inline-flex size-14 items-center justify-center rounded-full bg-invert text-invert-fg transition-transform duration-300 hover:scale-105 motion-reduce:hover:scale-100"
                        >
                            <Menu size={22} aria-hidden />
                        </button>
                    </div>
                </nav>
            </header>
            <AnimatePresence>{open && <MenuOverlay onClose={close} />}</AnimatePresence>
        </>
    );
}

function MenuOverlay({ onClose }: { onClose: () => void }) {
    const dialog = useRef<HTMLDivElement>(null);

    useEffect(() => {
        document.body.style.overflow = 'hidden';
        dialog.current?.querySelector<HTMLElement>('a, button')?.focus();
        return () => {
            document.body.style.overflow = '';
        };
    }, []);

    // Escape closes; Tab stays inside the menu while it is open.
    function onKeyDown(event: KeyboardEvent) {
        if (event.key === 'Escape') return onClose();
        if (event.key !== 'Tab' || !dialog.current) return;
        const focusable = dialog.current.querySelectorAll<HTMLElement>('a, button');
        const first = focusable[0];
        const last = focusable[focusable.length - 1];
        if (event.shiftKey && document.activeElement === first) {
            event.preventDefault();
            last.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
            event.preventDefault();
            first.focus();
        }
    }

    return (
        <m.div
            id="site-menu"
            ref={dialog}
            role="dialog"
            aria-modal="true"
            aria-label="Site menu"
            onKeyDown={onKeyDown}
            className="site fixed inset-0 z-50 overflow-y-auto"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: duration.base }}
        >
            <div className="container-page flex min-h-full flex-col py-6">
                <div className="flex items-center justify-between">
                    <p className="section-label">Menu</p>
                    <button
                        type="button"
                        onClick={onClose}
                        aria-label="Close menu"
                        className="inline-flex size-14 items-center justify-center rounded-full bg-invert text-invert-fg"
                    >
                        <X size={22} aria-hidden />
                    </button>
                </div>

                <m.ul className="mt-section-sm flex flex-col" variants={stagger} initial="hidden" animate="show">
                    {navLinks.map((link) => (
                        <m.li key={link.href} variants={fadeUp} className="border-b border-edge">
                            <Link
                                href={link.href}
                                onClick={onClose}
                                className="flex items-baseline gap-6 py-4 text-heading font-black tracking-display text-muted uppercase transition-colors duration-300 hover:text-fg md:text-display-sm"
                            >
                                <span className="w-6 font-mono text-label font-normal tracking-label text-dim">
                                    {link.number ?? '—'}
                                </span>
                                {link.label}
                            </Link>
                        </m.li>
                    ))}
                </m.ul>

                <div className="mt-auto flex flex-wrap items-center justify-between gap-6 pt-section-sm">
                    <p className="section-label">{profile.location}</p>
                    <a
                        href={`mailto:${profile.links.email}`}
                        className="inline-flex min-h-touch items-center font-mono text-small text-muted hover:text-fg"
                    >
                        {profile.links.email}
                    </a>
                </div>
            </div>
        </m.div>
    );
}
