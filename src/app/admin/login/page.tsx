import type { Metadata } from 'next';
import { redirect } from 'next/navigation';

import { currentUser } from '@/lib/auth';
import { Page } from '@/lib/page';
import Login from '@/views/Admin/Login';

export const metadata: Metadata = { title: 'Sign in' };

export default async function LoginPage() {
    if (await currentUser()) redirect('/admin');

    return (
        <Page>
            <Login />
        </Page>
    );
}
