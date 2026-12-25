import { fileURLToPath } from 'node:url';

import { defineConfig, globalIgnores, includeIgnoreFile } from 'eslint/config';
import { angular, angularTemplate, recommended, storybook, vitest } from 'lint-suite/eslint';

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
    globalIgnores(['**/*.timestamp*']),
    ...recommended,
    ...angular,
    ...angularTemplate,
    ...vitest,
    ...storybook,
    {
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
