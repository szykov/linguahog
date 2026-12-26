import shared from '../../eslint.config.mjs';

export default [
    ...shared,
    {
        // These stories show Sass values as plain HTML. There is no component to name.
        files: ['src/stories/foundations/**/*.stories.ts'],
        rules: { 'storybook/csf-component': 'off' }
    }
];
