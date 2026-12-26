import type { Decorator, Preview } from '@storybook/angular-vite';

import { applyColorScheme } from './color-scheme';
import { docsContainer } from './docs-container';
import './theme.scss';

type ToolbarConfig = NonNullable<NonNullable<Preview['globalTypes']>[string]['toolbar']>;

const withColorScheme: Decorator = (story, { globals }) => {
    applyColorScheme(globals);

    return story();
};

// An accessibility problem in any story fails the tests.
const a11y = { test: 'error' };
const docs = { container: docsContainer };
const storySort = { order: ['Start here', 'Foundations', 'Material', 'Parts'] };
const options = { storySort };
const parameters = { a11y, docs, options };

const items: ToolbarConfig['items'] = [
    { value: 'light', title: 'Light', icon: 'sun' },
    { value: 'dark', title: 'Dark', icon: 'moon' }
];
const toolbar = { title: 'Colour scheme', items, dynamicTitle: true };
const colorScheme = { description: 'Light or dark', toolbar };
const globalTypes = { colorScheme };
const initialGlobals = { colorScheme: 'light' };

const preview: Preview = { decorators: [withColorScheme], parameters, globalTypes, initialGlobals };

export default preview;
