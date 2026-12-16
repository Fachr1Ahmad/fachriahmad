'use client';

import { useEffect, useState } from 'react';
import { router, usePage } from '@/lib/inertia';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { ThemeToggle } from './ThemeToggle';
import { EASE } from './Reveal';
import { GITHUB, LINKEDIN } from './socials';

const navItems = [
    { name: 'About', href: '/about' },
    { name: 'Skills', href: '/#skills' },
    { name: 'Projects', href: '/projects' },
    { name: 'Blog', href: '/blog' },
    { name: 'Business', href: '/#achievements' },
    { name: 'Contact', href: '/#contact' },
];

/** Scrolls to a section on the home page, or visits the page that holds it. */
export function goTo(href: string, currentUrl: string) {
    const [path, hash] = href.split('#');
    const currentPath = currentUrl.split(/[?#]/)[0];

    if (hash && currentPath === (path || '/')) {
        document.getElementById(hash)?.scrollIntoView({ behavior: 'smooth' });
        return;
    }
    router.visit(href);
}

function useClock() {
    const [now, setNow] = useState(() => new Date());
    useEffect(() => {
        const t = setInterval(() => setNow(new Date()), 15_000);
        return () => clearInterval(t);
    }, []);
    return now.toLocaleTimeString('en-GB', {
        hour: '2-digit',
        minute: '2-digit',
        timeZone: 'Asia/Jakarta',
    });
}

/** Three slanted bars — the brand mark, echoed in the ticker under the hero. */
export function Bars({ className = '' }: { className?: string }) {
    return (
        <svg viewBox="0 0 22 16" aria-hidden className={className} fill="currentColor">
            <path d="M4 0h4L4 16H0zM11 0h4l-4 16H7zM18 0h4l-4 16h-4z" />
        </svg>
    );
}

export function Navigation({ overHero = false }: { overHero?: boolean }) {
    const { url } = usePage();
    const [isOpen, setIsOpen] = useState(false);
    const [isScrolled, setIsScrolled] = useState(false);
    const time = useClock();

    useEffect(() => {
        const onScroll = () => setIsScrolled(!overHero || window.scrollY > window.innerHeight * 0.75);
        onScroll();
        window.addEventListener('scroll', onScroll, { passive: true });
        return () => window.removeEventListener('scroll', onScroll);
    }, [overHero]);

    useEffect(() => {
        document.body.style.overflow = isOpen ? 'hidden' : '';
    }, [isOpen]);

    const go = (href: string) => {
        setIsOpen(false);
        goTo(href, url);
    };

    // Over the dark hero the bar is transparent with white text; past it, it turns solid.
    const solid = isScrolled && !isOpen;

    return (
        <>
            <header
                className={`fixed inset-x-0 top-0 z-50 transition-[background-color,color,box-shadow] duration-500 ${
                    solid
                        ? 'bg-paper/90 text-ink shadow-[0_1px_0_hsl(var(--line))] backdrop-blur-md'
                        : 'on-dark bg-transparent text-white'
                }`}
            >
                <div className="gutter grid h-16 grid-cols-[1fr_auto] items-center md:h-20 lg:grid-cols-[1fr_auto_1fr]">
                    <button
                        onClick={() => go('/#hero')}
                        className="flex items-baseline gap-3 justify-self-start"
                        aria-label="Back to top"
                    >
                        <span className="caps flex items-center gap-1.5 text-[1.5rem] leading-none">
                            <Bars className="h-[0.62em] text-hot" />
                            Fachri
                        </span>
                        <span className="hidden text-[0.8125rem] font-medium tabular-nums opacity-70 sm:inline">
                            {time} WIB
                        </span>
                    </button>

                    <nav aria-label="Sections" className="hidden lg:block">
                        <ul className="flex items-center gap-8">
                            {navItems.map((item) => (
                                <li key={item.href}>
                                    <a
                                        href={item.href}
                                        onClick={(event) => {
                                            event.preventDefault();
                                            go(item.href);
                                        }}
                                        className="group relative block py-2 text-[0.9375rem] font-medium"
                                    >
                                        {item.name}
                                        <span className="absolute inset-x-0 bottom-1 h-[1.5px] origin-right scale-x-0 bg-current transition-transform duration-500 [transition-timing-function:cubic-bezier(0.16,1,0.3,1)] group-hover:origin-left group-hover:scale-x-100" />
                                    </a>
                                </li>
                            ))}
                        </ul>
                    </nav>

                    <div className="flex items-center gap-2 justify-self-end">
                        <ThemeToggle
                            className={solid ? 'hover:bg-grey' : 'bg-white/15 backdrop-blur-xs hover:bg-white/25'}
                        />
                        <button
                            onClick={() => go('/#contact')}
                            className="pill hidden h-10 bg-hot px-4 text-white hover:bg-white hover:text-night sm:inline-flex md:h-11 md:px-5"
                        >
                            Say Hello
                        </button>
                        <button
                            type="button"
                            onClick={() => setIsOpen((v) => !v)}
                            aria-expanded={isOpen}
                            aria-label={isOpen ? 'Close the menu' : 'Open the menu'}
                            className={`relative grid size-10 place-items-center rounded-full transition-colors duration-500 lg:hidden ${
                                solid ? 'bg-ink text-paper' : 'bg-white/15 backdrop-blur-xs'
                            }`}
                        >
                            <span
                                className={`absolute h-[1.5px] w-4 bg-current transition-transform duration-500 ${
                                    isOpen ? 'rotate-45' : '-translate-y-[3px]'
                                }`}
                            />
                            <span
                                className={`absolute h-[1.5px] w-4 bg-current transition-transform duration-500 ${
                                    isOpen ? '-rotate-45' : 'translate-y-[3px]'
                                }`}
                            />
                        </button>
                    </div>
                </div>
            </header>

            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        id="phone-menu"
                        initial={{ clipPath: 'inset(0 0 100% 0)' }}
                        animate={{ clipPath: 'inset(0 0 0% 0)' }}
                        exit={{ clipPath: 'inset(0 0 100% 0)' }}
                        transition={{ duration: 0.7, ease: EASE }}
                        className="on-dark gutter fixed inset-0 z-40 flex flex-col bg-night pt-24 pb-8 text-white lg:hidden"
                    >
                        <nav className="flex-1">
                            <ul className="border-t border-white/15">
                                {navItems.map((item, i) => (
                                    <motion.li
                                        key={item.href}
                                        initial={{ opacity: 0, y: 24 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        transition={{ delay: 0.15 + i * 0.05, duration: 0.6, ease: EASE }}
                                        className="border-b border-white/15"
                                    >
                                        <a
                                            href={item.href}
                                            onClick={(event) => {
                                                event.preventDefault();
                                                go(item.href);
                                            }}
                                            className="flex w-full items-center justify-between py-4 text-left"
                                        >
                                            <span className="caps text-[clamp(2rem,8vw,3.25rem)] leading-[0.95]">
                                                {item.name}
                                            </span>
                                            <span className="text-[0.8125rem] tabular-nums text-white/50">
                                                0{i + 1}
                                            </span>
                                        </a>
                                    </motion.li>
                                ))}
                            </ul>
                        </nav>

                        <div className="flex items-end justify-between gap-4">
                            <div className="text-[0.8125rem] text-white/60">
                                <p className="font-semibold text-white">Fachri Ahmad</p>
                                <p>Assistant Analyst · BRI Head Office</p>
                            </div>
                            <div className="flex gap-2">
                                {[GITHUB, LINKEDIN].map((social) => (
                                    <a
                                        key={social.label}
                                        href={social.href}
                                        target="_blank"
                                        rel="noreferrer"
                                        aria-label={social.label}
                                        className="grid size-11 place-items-center rounded-full bg-white/10"
                                    >
                                        <social.icon size={18} />
                                    </a>
                                ))}
                                <button onClick={() => go('/#contact')} className="pill bg-hot text-white">
                                    Say Hello <ArrowUpRight size={16} />
                                </button>
                            </div>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </>
    );
}
