import type { Metadata } from 'next';
import { Archivo, DM_Sans, JetBrains_Mono, Poppins } from 'next/font/google';

import { APP_NAME } from '@/lib/app';

import './globals.css';

// Public site fonts, self-hosted by next/font so they always load (the old site fell back to Arial).
const dmSans = DM_Sans({
    subsets: ['latin'],
    weight: ['400', '500', '700', '900'],
    style: ['normal', 'italic'],
    variable: '--font-dm-sans',
});
const jetbrains = JetBrains_Mono({ subsets: ['latin'], weight: ['400', '500'], variable: '--font-jetbrains' });

// Admin fonts: not preloaded, so public pages never download them.
const archivo = Archivo({
    subsets: ['latin'],
    weight: ['400', '500', '600', '700'],
    variable: '--font-archivo',
    preload: false,
});
const poppins = Poppins({ subsets: ['latin'], weight: ['700', '900'], variable: '--font-poppins', preload: false });

// Content comes from the CMS, so every page reads it at request time instead of baking it in at build.
export const dynamic = 'force-dynamic';

export const metadata: Metadata = {
    metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL ?? 'http://localhost:3000'),
    title: { template: `%s · ${APP_NAME}`, default: `${APP_NAME} — Data Analyst & Full-Stack Developer` },
    description:
        'Data Analyst & Full-Stack Developer at BRI. Banking data analysis, reporting automation and web apps built with Laravel and React.',
    icons: { icon: '/favicon.png' },
};

// Applies the saved light/dark choice before first paint, so the page never flashes the wrong theme.
const themeScript = `try{var t=localStorage.getItem('theme');if(t==='light'||t==='dark')document.documentElement.dataset.theme=t}catch(e){}`;

export default function RootLayout({ children }: LayoutProps<'/'>) {
    return (
        <html
            lang="en"
            data-theme="dark"
            suppressHydrationWarning
            className={`${dmSans.variable} ${jetbrains.variable} ${archivo.variable} ${poppins.variable}`}
        >
            <head>
                <script dangerouslySetInnerHTML={{ __html: themeScript }} />
            </head>
            <body className="antialiased">{children}</body>
        </html>
    );
}
