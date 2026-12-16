import { z } from 'zod';

import { requireUser } from '@/lib/auth';
import { input, route } from '@/lib/http';
import { toSafeHtml } from '@/lib/markdown';

const Preview = z.object({
    markdown: z.string().max(200_000, 'The markdown field must not be greater than 200000 characters.').nullish(),
});

export const POST = route(async (request) => {
    await requireUser();
    const { markdown } = await input(request, Preview);

    return Response.json({ html: toSafeHtml(markdown ?? '') });
});
