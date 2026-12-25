import type { StorybookConfig } from '@storybook/angular-vite';

const core = { disableTelemetry: true };

const config: StorybookConfig = {
    framework: '@storybook/angular-vite',
    stories: ['../src/**/*.stories.ts'],
    addons: ['@storybook/addon-vitest', '@storybook/addon-a11y'],
    core
};

export default config;
