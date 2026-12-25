import angular from '@analogjs/vite-plugin-angular';
import type { WxtViteConfig } from 'wxt';
import { defineConfig } from 'wxt';

// WXT calls this once per build. The Angular plugin keeps state, so every build needs a new one; sharing it breaks `pnpm dev`.
const vite = (): WxtViteConfig => {
    const plugins = [angular({ tsconfig: 'tsconfig.json', disableTypeChecking: false })];
    const config = { plugins };

    return config;
};

const action = { default_title: 'Look up the selected word' };

export default defineConfig({
    manifest: {
        name: 'LinguaHog',
        description: 'Look up words on any page.',
        // Access to the current tab only, and only after a click. No host permissions.
        permissions: ['activeTab', 'scripting'],
        action
    },
    vite
});
