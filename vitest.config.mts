import { fileURLToPath } from 'node:url';

import { defineConfig } from 'vitest/config';

export default defineConfig({
    resolve: {
        alias: {
            '@': fileURLToPath(new URL('./src', import.meta.url)),
            'server-only': fileURLToPath(new URL('./tests/support/empty.ts', import.meta.url)),
        },
    },
    test: {
        environment: 'node',
        setupFiles: ['./tests/support/setup.ts'],
        env: { SESSION_SECRET: 'test-secret-that-is-at-least-32-characters-long' },
        testTimeout: 20_000,
        hookTimeout: 60_000,
    },
});
