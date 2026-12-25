import type { StorybookConfig } from '@storybook/angular-vite';

const core = { disableTelemetry: true };

const config: StorybookConfig = {
    framework: '@storybook/angular-vite',
    stories: ['../src/**/*.stories.ts'],
    // Runs the stories as tests, and checks each one for accessibility.
    addons: ['@storybook/addon-vitest', '@storybook/addon-a11y'],
    core
};

export default config;
