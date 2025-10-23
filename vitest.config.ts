import { defineConfig } from 'vitest/config';
import { fileURLToPath } from 'node:url';
import { dirname, resolve } from 'node:path';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

export default defineConfig({
    test: {
        globals: true,
        environment: 'node',
        include: ['tests/**/*.spec.ts'],
    },

    resolve: {
        alias: {
            '@shared': resolve(__dirname, 'src/shared/'),
            '@domain': resolve(__dirname, 'src/domain/'),
            '@infrastructure': resolve(__dirname, 'src/infrastructure/'),
            '@application': resolve(__dirname, 'src/application/'),
            '@composition': resolve(__dirname, 'src/composition/')
        },
    },
});