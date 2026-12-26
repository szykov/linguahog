import { fileURLToPath } from 'node:url';

import { defineConfig, globalIgnores, includeIgnoreFile } from 'eslint/config';
import { angular, angularTemplate, recommended, storybook, vitest } from 'lint-suite/eslint';

const gitignore = fileURLToPath(new URL('.gitignore', import.meta.url));

// Shared by every project. A project with rules of its own has an `eslint.config.mjs` that extends this one.
export default defineConfig([
    includeIgnoreFile(gitignore, { gitignoreResolution: true }),
    // Temporary files Vite writes while it loads a config.
    globalIgnores(['**/*.timestamp*']),
    // Presets from lint-suite. Our own rules come after them, so they win.
    ...recommended,
    ...angular,
    ...angularTemplate,
    ...vitest,
    ...storybook,
    {
        // Vitest, Storybook and other tools load these files by name, so nothing imports them.
        files: ['**/*.config.ts', '**/.storybook/*.ts', '**/*.stories.ts'],
        rules: { 'local/no-unused-exports': 'off' }
    }
]);
