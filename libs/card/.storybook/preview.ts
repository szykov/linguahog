import type { Preview } from '@storybook/angular-vite';

// An accessibility problem in any story fails the tests.
const a11y = { test: 'error' };
const parameters = { a11y };

const preview: Preview = { parameters };

export default preview;
