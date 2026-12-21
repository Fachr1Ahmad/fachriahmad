import type { NextConfig } from 'next';

// Cache Components stays off: every page reads fresh rows from Postgres, and keeping old routes
// mounted in hidden <Activity> trees would leave stale CMS forms behind after a save.
const nextConfig: NextConfig = {
    // CMS uploads live in Vercel Blob (see src/lib/uploads.ts); local dev serves them from /public.
    images: {
        remotePatterns: [{ protocol: 'https', hostname: '*.public.blob.vercel-storage.com' }],
    },
    turbopack: {
        root: import.meta.dirname,
        rules: {
            '*.css': {
                loaders: ['@tailwindcss/turbopack'],
                as: '*.css',
            },
        },
    },
};

export default nextConfig;
