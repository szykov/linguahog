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

// Every story runs as a test in real Chromium, once in light and once in dark.
export default defineConfig({ test: { projects: [storiesIn('light'), storiesIn('dark')] } });
