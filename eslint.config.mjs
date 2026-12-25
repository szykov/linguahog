import { fileURLToPath } from 'node:url';

import { defineConfig, globalIgnores, includeIgnoreFile } from 'eslint/config';
import { angular, angularTemplate, recommended, storybook, vitest } from 'lint-suite/eslint';

// Angular Material modules that open an overlay. The card must not use them.
const overlayModules = [
    'autocomplete',
    'bottom-sheet',
    'datepicker',
    'dialog',
    'menu',
    'select',
    'snack-bar',
    'timepicker',
    'tooltip'
];

const gitignore = fileURLToPath(new URL('.gitignore', import.meta.url));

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
        // Keeps core free of Angular and of the other projects.
        files: ['libs/core/**/*.ts'],
        rules: {
            'no-restricted-imports': [
                'error',
                {
                    patterns: [
                        { group: ['@angular/*', '@linguahog/*'], message: 'core is plain TypeScript and depends on no other project.' }
                    ]
                }
            ]
        }
    },
    {
        // Keeps overlays out of the card.
        files: ['libs/card/**/*.ts'],
        rules: {
            'no-restricted-imports': [
                'error',
                {
                    patterns: [
                        {
                            group: [
                                '@angular/cdk/overlay',
                                '@angular/cdk/dialog',
                                ...overlayModules.map((name) => `@angular/material/${name}`)
                            ],
                            message: 'Overlays render in the page body, outside the card and its styles.'
                        }
                    ]
                }
            ]
        }
    },
    {
        // WXT, Vitest and Storybook load these files by name, so nothing imports them.
        files: ['apps/extension/entrypoints/**', '**/*.config.ts', '**/.storybook/*.ts', '**/*.stories.ts'],
        rules: { 'local/no-unused-exports': 'off' }
    }
]);
