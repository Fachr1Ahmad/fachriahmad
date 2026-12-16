import type { Metadata } from 'next';
import { Archivo, Poppins } from 'next/font/google';

import { APP_NAME } from '@/lib/app';

import './globals.css';

const archivo = Archivo({ subsets: ['latin'], weight: ['400', '500', '600', '700'], variable: '--font-archivo' });
const poppins = Poppins({ subsets: ['latin'], weight: ['700', '900'], variable: '--font-poppins' });

// Content comes from the CMS, so every page reads it at request time instead of baking it in at build.
export const dynamic = 'force-dynamic';

export const metadata: Metadata = {
    metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL ?? 'http://localhost:3000'),
    title: { template: `%s · ${APP_NAME}`, default: APP_NAME },
    icons: { icon: '/favicon.png' },
};

// Applies the saved theme before first paint, so dark-mode visitors never see a white flash.
const themeScript = `try{if(localStorage.getItem('theme')==='dark')document.documentElement.classList.add('dark')}catch(e){}`;

export default function RootLayout({ children }: LayoutProps<'/'>) {
    return (
        <html lang="en" className={`${archivo.variable} ${poppins.variable}`} suppressHydrationWarning>
            <head>
                <script dangerouslySetInnerHTML={{ __html: themeScript }} />
            </head>
            <body className="antialiased">{children}</body>
        </html>
    );
}
