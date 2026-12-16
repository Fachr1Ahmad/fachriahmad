'use client';

import { motion } from 'framer-motion';
import type { ReactNode } from 'react';

export const EASE = [0.16, 1, 0.3, 1] as const;

/** Fade + rise into view once, used across every section for a consistent feel. */
export function Reveal({
    children,
    delay = 0,
    y = 28,
    className,
}: {
    children: ReactNode;
    delay?: number;
    y?: number;
    className?: string;
}) {
    return (
        <motion.div
            initial={{ opacity: 0, y }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.9, delay, ease: EASE }}
            className={className}
        >
            {children}
        </motion.div>
    );
}

/** Big headline whose lines slide up from a mask.
 *  The heading itself is observed (not the masked lines, which sit outside
 *  their clipping box until revealed and would never count as visible). */
export function MaskHeading({
    lines,
    className = '',
    as = 'h2',
    id,
}: {
    lines: ReactNode[];
    className?: string;
    as?: 'h1' | 'h2';
    id?: string;
}) {
    const Tag = as === 'h1' ? motion.h1 : motion.h2;
    return (
        <Tag
            id={id}
            className={className}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, margin: '-40px' }}
            transition={{ staggerChildren: 0.08 }}
        >
            {lines.map((line, i) => (
                <span key={i} className="block overflow-hidden pb-[0.04em]">
                    <motion.span
                        className="block"
                        variants={{ hidden: { y: '105%' }, show: { y: 0 } }}
                        transition={{ duration: 1, ease: EASE }}
                    >
                        {line}
                    </motion.span>
                </span>
            ))}
        </Tag>
    );
}
