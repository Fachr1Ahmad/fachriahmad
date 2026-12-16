'use client';

import { useRef, useState } from 'react';
import { upload as uploadToBlob } from '@vercel/blob/client';
import { router } from '@/lib/inertia';
import { ACCEPTED_IMAGES as ACCEPTED_TYPES, MAX_FILES_PER_UPLOAD, MAX_IMAGE_BYTES } from '@/lib/uploads';
import { Upload } from 'lucide-react';

export const ACCEPTED_IMAGES = ACCEPTED_TYPES.join(',');

function problemWith(files: File[]): string | null {
    if (files.length > MAX_FILES_PER_UPLOAD) return `Upload at most ${MAX_FILES_PER_UPLOAD} images at a time.`;
    const wrongType = files.find((file) => !ACCEPTED_TYPES.includes(file.type));
    if (wrongType) return `${wrongType.name} isn't a JPG, PNG, GIF, WebP or BMP image.`;
    const tooBig = files.find((file) => file.size > MAX_IMAGE_BYTES);
    if (tooBig) return `${tooBig.name} is larger than 5 MB.`;
    return null;
}

/**
 * Sends each image straight to Vercel Blob, then records them in the media library. The current page keeps its
 * state, so open forms aren't lost.
 */
export function MediaUpload({ label = 'Upload images' }: { label?: string }) {
    const input = useRef<HTMLInputElement>(null);
    const [uploading, setUploading] = useState(false);
    const [error, setError] = useState<string | null>(null);

    const finish = () => {
        setUploading(false);
        if (input.current) input.current.value = '';
    };

    const upload = async (list: FileList | null) => {
        const files = Array.from(list ?? []);
        if (files.length === 0) return;

        setError(null);
        const problem = problemWith(files);
        if (problem) {
            setError(problem);
            finish();
            return;
        }

        setUploading(true);
        try {
            const uploaded = await Promise.all(
                files.map(async (file) => {
                    const blob = await uploadToBlob(`media/${file.name}`, file, {
                        access: 'public',
                        handleUploadUrl: '/api/admin/media/upload',
                        contentType: file.type,
                    });
                    return { url: blob.url, pathname: blob.pathname, mime: file.type, size: file.size, filename: file.name };
                }),
            );

            await router.post(
                '/admin/media',
                { files: uploaded },
                {
                    preserveState: true,
                    preserveScroll: true,
                    onError: (errors) => setError(Object.values(errors)[0] ?? 'Upload failed.'),
                },
            );
        } catch {
            setError('Upload failed. Try again.');
        } finally {
            finish();
        }
    };

    return (
        <div>
            <label className={`pill pill-outline h-10 cursor-pointer px-4 ${uploading ? 'opacity-60' : ''}`}>
                <Upload size={16} aria-hidden />
                {uploading ? 'Uploading…' : label}
                <input
                    ref={input}
                    type="file"
                    accept={ACCEPTED_IMAGES}
                    multiple
                    disabled={uploading}
                    className="sr-only"
                    onChange={(event) => void upload(event.target.files)}
                />
            </label>
            {error && <p className="field-error">{error}</p>}
            <p className="field-hint">JPG, PNG, GIF, WebP or BMP · up to 5 MB each · 10 at a time</p>
        </div>
    );
}
