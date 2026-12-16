import { handleUpload, type HandleUploadBody } from '@vercel/blob/client';

import { requireUser } from '@/lib/auth';
import { route } from '@/lib/http';
import { ACCEPTED_IMAGES, MAX_IMAGE_BYTES } from '@/lib/uploads';

/**
 * Hands the browser a short-lived token to upload one image straight to Vercel Blob, which sidesteps the 4.5 MB
 * request limit on Vercel Functions. The media row is created afterwards by `POST /api/admin/media`.
 */
export const POST = route(async (request) => {
    const body = (await request.json()) as HandleUploadBody;

    const result = await handleUpload({
        body,
        request,
        onBeforeGenerateToken: async () => {
            await requireUser();
            return {
                allowedContentTypes: ACCEPTED_IMAGES,
                maximumSizeInBytes: MAX_IMAGE_BYTES,
                addRandomSuffix: true,
            };
        },
    });

    return Response.json(result);
});
