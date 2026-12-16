import 'server-only';

import type { ReactNode } from 'react';

import { unreadCount } from '@/data/admin';

import { APP_NAME } from './app';
import { currentUser } from './auth';
import { PageProvider } from './inertia';

/** Wraps a view with the props every page shares: the app name and, when signed in, the admin and their inbox count. */
export async function Page({ children }: { children: ReactNode }) {
    const user = await currentUser();

    const shared = {
        name: APP_NAME,
        auth: {
            user: user ? { name: user.name, email: user.email } : null,
            unread_messages: user ? await unreadCount() : null,
        },
    };

    return <PageProvider shared={shared}>{children}</PageProvider>;
}
