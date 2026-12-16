export const ACCEPTED_IMAGES = ['image/jpeg', 'image/png', 'image/gif', 'image/webp', 'image/bmp'];
export const MAX_IMAGE_BYTES = 5 * 1024 * 1024;
export const MAX_FILES_PER_UPLOAD = 10;

/** Keeps the uploader's file name for display only; it never becomes a path. */
export function displayName(clientName: string | null | undefined): string {
    const name = [...(clientName ?? 'image')]
        .filter((char) => char.charCodeAt(0) >= 32 && char.charCodeAt(0) !== 127)
        .slice(0, 200)
        .join('');

    return name.trim() === '' ? 'image' : name;
}

/** Blob URLs look like `https://<store>.public.blob.vercel-storage.com/media/...`. */
export function isBlobUrl(value: string): boolean {
    try {
        const url = new URL(value);
        return url.protocol === 'https:' && url.hostname.endsWith('.public.blob.vercel-storage.com');
    } catch {
        return false;
    }
}
