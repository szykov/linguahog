import shared from '../../eslint.config.mjs';

export default [
    ...shared,
    {
        // These stories show Sass values as plain HTML. There is no component to name.
        files: ['src/{docs,stories}/foundations/**/*.stories.ts'],
        rules: { 'storybook/csf-component': 'off' }
    },
    {
        // The rule only reads TypeScript, and so far only our Sass uses Material. Remove this once a story imports it.
        files: ['package.json'],
        rules: { 'modular-boundaries/dependency-checks': ['error', { ignoredDependencies: ['@angular/material'] }] }
    }
];
