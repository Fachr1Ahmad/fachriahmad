import type { Metadata } from 'next';
import { Archivo, JetBrains_Mono, Plus_Jakarta_Sans, Poppins } from 'next/font/google';

import { APP_NAME } from '@/lib/app';

import './globals.css';

// Public site fonts.
const jakarta = Plus_Jakarta_Sans({
    subsets: ['latin'],
    weight: ['400', '500', '700', '800'],
    variable: '--font-plus-jakarta',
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

export default function RootLayout({ children }: LayoutProps<'/'>) {
    return (
        <html lang="en" className={`${jakarta.variable} ${jetbrains.variable} ${archivo.variable} ${poppins.variable}`}>
            <body className="antialiased">{children}</body>
        </html>
    );
}
