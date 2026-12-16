import 'server-only';

import { marked } from 'marked';
import sanitizeHtml from 'sanitize-html';

const allowedTags = [
    ...sanitizeHtml.defaults.allowedTags,
    'img',
    'h1',
    'h2',
    'del',
    's',
    'ins',
    'details',
    'summary',
];

/** Renders untrusted Markdown to HTML that is safe to inject into a page. */
export function toSafeHtml(markdown: string): string {
    const unsafeHtml = marked.parse(markdown, { async: false, gfm: true });

    return sanitizeHtml(unsafeHtml, {
        allowedTags,
        allowedAttributes: {
            a: ['href', 'title', 'rel'],
            img: ['src', 'alt', 'title', 'width', 'height'],
            th: ['align', 'colspan', 'rowspan'],
            td: ['align', 'colspan', 'rowspan'],
            '*': ['lang'],
        },
        allowedSchemes: ['http', 'https', 'mailto'],
        transformTags: {
            a: sanitizeHtml.simpleTransform('a', { rel: 'noopener noreferrer nofollow' }),
        },
    });
}
