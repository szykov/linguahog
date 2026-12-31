import type { StorybookConfig } from '@storybook/angular-vite';

const core = { disableTelemetry: true };

const config: StorybookConfig = {
    framework: '@storybook/angular-vite',
    stories: ['../src/**/*.mdx', '../src/**/*.stories.ts'],
    // Docs pages, the stories as tests, and an accessibility check of each story.
    addons: ['@storybook/addon-docs', '@storybook/addon-vitest', '@storybook/addon-a11y'],
    core
};

export default config;
