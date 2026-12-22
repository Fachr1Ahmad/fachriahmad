'use client';

import { ArrowUp } from 'lucide-react';

import { navLinks, profile } from '@/data/content';
import { Link } from '@/lib/inertia';

export function Footer() {
    function backToTop() {
        window.scrollTo({ top: 0 });
        document.getElementById('main')?.focus({ preventScroll: true });
    }

    return (
        <footer className="section border-t border-edge">
            <div className="container-page">
                <p className="text-display-sm font-black tracking-display uppercase md:text-display">{profile.name}</p>
                <div className="mt-16 flex flex-col gap-8 border-t border-edge pt-8 md:flex-row md:items-center md:justify-between">
                    <nav aria-label="Footer">
                        <ul className="-mx-3 flex flex-wrap">
                            {navLinks.map((link) => (
                                <li key={link.href}>
                                    <Link href={link.href} className="text-link px-3">
                                        {link.label}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </nav>
                    <div className="flex flex-wrap items-center justify-between gap-6">
                        <p className="section-label">
                            © {new Date().getFullYear()} {profile.name}
                        </p>
                        <button type="button" onClick={backToTop} className="btn-ghost whitespace-nowrap">
                            Back to top <ArrowUp size={16} aria-hidden />
                        </button>
                    </div>
                </div>
            </div>
        </footer>
    );
}
