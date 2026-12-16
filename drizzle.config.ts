import { existsSync } from 'node:fs';

import { defineConfig } from 'drizzle-kit';

// Locally the connection lives in .env.local; on Vercel it comes from the project's environment variables.
if (existsSync('.env.local')) process.loadEnvFile('.env.local');

export default defineConfig({
    schema: './src/db/schema.ts',
    out: './drizzle',
    dialect: 'postgresql',
    dbCredentials: {
        url: process.env.DATABASE_URL_UNPOOLED ?? process.env.DATABASE_URL ?? '',
    },
});
