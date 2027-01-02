import { fileURLToPath } from 'node:url';

import { defineConfig, globalIgnores, includeIgnoreFile } from 'eslint/config';
import { angular, angularTemplate, recommended, storybook, vitest } from 'lint-suite/eslint';

const gitignore = fileURLToPath(new URL('.gitignore', import.meta.url));
// Absolute, because the rule looks from the folder of the project.
const designSystemStyles = fileURLToPath(new URL('libs/design-system/src/styles/theme/_index.scss', import.meta.url));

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
    },
    {
        // The `lh-` classes come with the theme of the design system.
        files: ['**/*.html'],
        // For a template inside a `.ts` file, the rule can't find the component's own styles and would report its classes.
        ignores: ['**/*.ts/*.html'],
        rules: {
            'lint-suite-angular-template/no-unstyled-classes': ['error', { globalStyles: [designSystemStyles] }]
        }
    },
    {
        files: ['**/*.html'],
        rules: {
            // The `lh-` classes have no base class: Material's own element is the base.
            'lint-suite-angular-template/no-modifier-without-base': ['error', { ignoreClassPatterns: ['^(js|qa|mat|cdk|mdc|lh)-'] }]
        }
    },
    {
        files: ['**/package.json'],
        rules: {
            // Only stylesheets import it, which this rule doesn't read.
            'modular-boundaries/dependency-checks': ['error', { ignoredDependencies: ['@linguahog/design-system'] }]
        }
    }
]);
