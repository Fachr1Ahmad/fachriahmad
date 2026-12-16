import { endSession } from '@/lib/auth';
import { done, route } from '@/lib/http';

export const POST = route(async () => {
    await endSession();

    return done({ redirect: '/admin/login' });
});
