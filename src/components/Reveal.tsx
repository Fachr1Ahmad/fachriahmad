'use client';

import { m } from 'framer-motion';
import type { ReactNode } from 'react';

import { fadeUp } from '@/lib/motion';

type Props = {
    children: ReactNode;
    className?: string;
    as?: 'div' | 'li' | 'article';
};

/** Fades and slides its content in once, when it scrolls into view. */
export function Reveal({ children, className, as = 'div' }: Props) {
    const Tag = m[as];

    return (
        <Tag
            className={className}
            variants={fadeUp}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, margin: '0px 0px -80px 0px' }}
        >
            {children}
        </Tag>
    );
}
