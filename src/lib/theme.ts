'use client';

import { useEffect, useState } from 'react';

export type Theme = 'dark' | 'light';

// The root layout's inline script sets data-theme before first paint; this keeps it in sync afterwards.
export function useTheme() {
    const [theme, setTheme] = useState<Theme>('dark');

    useEffect(() => {
        setTheme(document.documentElement.dataset.theme === 'light' ? 'light' : 'dark');
    }, []);

    function toggle() {
        const next = theme === 'dark' ? 'light' : 'dark';
        document.documentElement.dataset.theme = next;
        localStorage.setItem('theme', next);
        setTheme(next);
    }

    return { theme, toggle };
}
