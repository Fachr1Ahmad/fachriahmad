import { describe, expect, it } from 'vitest';

import { formatLocalTime, parseLocalTime } from '@/lib/dates';
import { toSafeHtml } from '@/lib/markdown';
import { moveItem, moveWithinLane } from '@/lib/ordering';
import { uniqueSlug } from '@/lib/slug';
import { displayName, isBlobUrl } from '@/lib/uploads';

describe('markdown', () => {
    it('renders headings, emphasis, links and tables', () => {
        const html = toSafeHtml('## Title\n\n**bold** and [link](https://example.com)\n\n| a |\n|---|\n| 1 |');

        expect(html).toContain('<h2>Title</h2>');
        expect(html).toContain('<strong>bold</strong>');
        expect(html).toContain('href="https://example.com"');
        expect(html).toContain('rel="noopener noreferrer nofollow"');
        expect(html).toContain('<table>');
    });

    it('strips scripts, event handlers, javascript: links and iframes', () => {
        const html = toSafeHtml(
            '<script>alert(1)</script>\n\n<img src=x onerror=alert(1)>\n\n[click](javascript:alert(1))\n\n<iframe src="https://evil.test"></iframe>',
        );

        expect(html).not.toContain('<script');
        expect(html).not.toContain('onerror');
        expect(html).not.toContain('javascript:');
        expect(html).not.toContain('<iframe');
    });
});

describe('editor times', () => {
    it('reads CMS times as Jakarta time and writes them back the same way', () => {
        const at = parseLocalTime('2026-12-16T09:30');

        expect(at?.toISOString()).toBe('2026-12-16T02:30:00.000Z');
        expect(formatLocalTime(at)).toBe('2026-12-16T09:30');
        expect(parseLocalTime('')).toBeNull();
    });
});

describe('slugs', () => {
    it('builds a slug from the title and numbers it past taken ones', () => {
        expect(uniqueSlug('Café Résumé!', 'post', new Set())).toBe('cafe-resume');
        expect(uniqueSlug('Hello', 'post', new Set(['hello', 'hello-2']))).toBe('hello-3');
        expect(uniqueSlug('!!!', 'post', new Set())).toBe('post');
    });
});

describe('ordering', () => {
    it('swaps with a neighbour and stops at the ends', () => {
        expect(moveItem([1, 2, 3], (n) => n === 3, 'up')).toEqual([1, 3, 2]);
        expect(moveItem([1, 2, 3], (n) => n === 3, 'down')).toEqual([1, 2, 3]);
    });

    it('moves within a lane only', () => {
        const items = ['a1', 'b1', 'a2'];
        expect(moveWithinLane(items, (x) => x === 'a1', (x) => x.startsWith('a'), 'down')).toEqual(['a2', 'b1', 'a1']);
    });
});

describe('uploads', () => {
    it('keeps a display name free of control characters', () => {
        expect(displayName('photo\u0000.jpg')).toBe('photo.jpg');
        expect(displayName('   ')).toBe('image');
    });

    it('accepts only Vercel Blob URLs', () => {
        expect(isBlobUrl('https://abc.public.blob.vercel-storage.com/media/x.jpg')).toBe(true);
        expect(isBlobUrl('https://evil.example.com/x.jpg')).toBe(false);
        expect(isBlobUrl('http://abc.public.blob.vercel-storage.com/x.jpg')).toBe(false);
    });
});
