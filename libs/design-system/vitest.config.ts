import { storybookTest } from '@storybook/addon-vitest/vitest-plugin';
import { storybookAngularVitest } from '@storybook/angular-vite/vitest';
import { playwright } from '@vitest/browser-playwright';
import type { TestProjectInlineConfiguration } from 'vitest/config';
import { defineConfig } from 'vitest/config';

const storiesIn = (colorScheme: 'dark' | 'light'): TestProjectInlineConfiguration => {
    const stories = storybookTest({ configDir: '.storybook', initialGlobals: { colorScheme } });
    const browser = { enabled: true, headless: true, provider: playwright(), instances: [{ browser: 'chromium' as const }] };
    const test = { name: colorScheme, browser };
    const project = { plugins: [storybookAngularVitest({ zoneless: true }), stories], test };

    return project;
};

// The tests of our tokens. They run in Node and read the compiled Sass, which Vitest leaves out unless `css` is on.
const tokens: TestProjectInlineConfiguration = {
    test: {
        name: 'tokens',
        include: ['src/**/*.spec.ts'],
        css: true,
        // The cache misses a change in a Sass file that another one imports, so the tests would pass on old values.
        fsModuleCache: false
    }
};

// Every story runs as a test in real Chromium, once in light and once in dark.
export default defineConfig({ test: { projects: [tokens, storiesIn('light'), storiesIn('dark')] } });
