import type { Preview } from '@storybook/angular-vite';
import { applicationConfig } from '@storybook/angular-vite';

import { cardProviders } from '../src/mount-word-card/card-providers';

// An accessibility problem in any story fails the tests.
const a11y = { test: 'error' };
const parameters = { a11y };

const withProviders = applicationConfig({ providers: cardProviders });

const preview: Preview = { decorators: [withProviders], parameters };

export default preview;
