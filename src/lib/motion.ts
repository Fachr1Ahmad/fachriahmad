import type { Transition, Variants } from 'framer-motion';

export const duration = { fast: 0.2, base: 0.3, slow: 0.4 } as const;

export const ease: Transition['ease'] = [0.22, 1, 0.36, 1];

// Fade + 16px slide, 300ms; children of `stagger` follow 60ms apart. MotionConfig reducedMotion="user" drops the slide.
export const fadeUp: Variants = {
    hidden: { opacity: 0, y: 16 },
    show: { opacity: 1, y: 0, transition: { duration: duration.base, ease } },
};

// Above the fold, content must be visible on first paint (a fade would delay LCP), so it only slides.
export const rise: Variants = {
    hidden: { y: 16 },
    show: { y: 0, transition: { duration: duration.base, ease } },
};

export const stagger: Variants = {
    hidden: {},
    show: { transition: { staggerChildren: 0.06 } },
};
