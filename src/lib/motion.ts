import type { Transition, Variants } from 'framer-motion';

export const duration = { fast: 0.2, base: 0.3, slow: 0.4 } as const;

export const ease: Transition['ease'] = [0.22, 1, 0.36, 1];

export const fadeUp: Variants = {
    hidden: { opacity: 0, y: 12 },
    show: { opacity: 1, y: 0, transition: { duration: duration.base, ease } },
};

export const stagger: Variants = {
    hidden: {},
    show: { transition: { staggerChildren: 0.06 } },
};
