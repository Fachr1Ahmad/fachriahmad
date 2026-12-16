export const SLUG_PATTERN = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;

export function slugify(text: string): string {
    return text
        .normalize('NFKD')
        .replace(/[̀-ͯ]/g, '')
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, '-')
        .replace(/^-+|-+$/g, '');
}

/** Builds a slug from the title, adding `-2`, `-3`, … until it isn't one of the `taken` slugs. */
export function uniqueSlug(title: string, fallback: string, taken: Set<string>): string {
    const base = slugify(title) || fallback;

    let candidate = base;
    for (let suffix = 2; taken.has(candidate); suffix++) {
        candidate = `${base}-${suffix}`;
    }

    return candidate;
}
