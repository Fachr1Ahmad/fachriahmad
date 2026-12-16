import { z } from 'zod';

import { db } from '@/db';
import { media } from '@/db/schema';
import { requireUser } from '@/lib/auth';
import { done, input, route } from '@/lib/http';
import { ACCEPTED_IMAGES, MAX_FILES_PER_UPLOAD, MAX_IMAGE_BYTES, displayName, isBlobUrl } from '@/lib/uploads';

const UploadedImage = z.object({
    url: z.string().refine(isBlobUrl, 'The file must be uploaded to the media store.'),
    pathname: z.string().min(1).max(500),
    mime: z.string().refine((mime) => ACCEPTED_IMAGES.includes(mime), 'The files field must be an image.'),
    size: z.number().int().positive().max(MAX_IMAGE_BYTES, 'The files field must not be greater than 5120 kilobytes.'),
    filename: z.string().nullish(),
});

const Upload = z.object({
    files: z
        .array(UploadedImage, { error: 'The files field is required.' })
        .min(1, 'The files field is required.')
        .max(MAX_FILES_PER_UPLOAD, `The files field must not have more than ${MAX_FILES_PER_UPLOAD} items.`),
});

/** Records images the browser already uploaded to Vercel Blob. */
export const POST = route(async (request) => {
    await requireUser();
    const { files } = await input(request, Upload);

    await db()
        .insert(media)
        .values(
            files.map((file) => ({
                filename: displayName(file.filename),
                url: file.url,
                pathname: file.pathname,
                mime: file.mime,
                size: file.size,
            })),
        )
        .onConflictDoNothing({ target: media.url });

    const noun = files.length === 1 ? 'image' : 'images';
    return done({ status: `Uploaded ${files.length} ${noun}.` });
});
