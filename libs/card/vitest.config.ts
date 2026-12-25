import { storybookTest } from '@storybook/addon-vitest/vitest-plugin';
import { storybookAngularVitest } from '@storybook/angular-vite/vitest';
import { playwright } from '@vitest/browser-playwright';
import { defineConfig } from 'vitest/config';

// Every story runs as a test in real Chromium.
export default defineConfig({
    plugins: [storybookAngularVitest({ zoneless: true }), storybookTest({ configDir: '.storybook' })],
    test: {
        browser: { enabled: true, headless: true, provider: playwright(), instances: [{ browser: 'chromium' }] }
    }
});
