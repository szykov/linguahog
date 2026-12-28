import angular from '@analogjs/vite-plugin-angular';
import type { ResolvedPublicFile, Wxt, WxtViteConfig } from 'wxt';
import { defineConfig } from 'wxt';

// WXT calls this once per build. The Angular plugin keeps state, so every build needs a new one; sharing it breaks `pnpm dev`.
const vite = (): WxtViteConfig => {
    const plugins = [angular({ tsconfig: 'tsconfig.json', disableTypeChecking: false })];
    const config = { plugins };

    return config;
};

// Lucide's licence must ship with its icons.
const addLicenses = ({ config: { root } }: Wxt, files: ResolvedPublicFile[]): void => {
    files.push({
        absoluteSrc: `${root}/node_modules/@lucide/angular/LICENSE`,
        relativeDest: 'licenses/lucide.txt'
    });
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
    hooks: { 'build:publicAssets': addLicenses },
    vite
});
