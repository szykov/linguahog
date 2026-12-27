import { MAT_RIPPLE_GLOBAL_OPTIONS } from '@angular/material/core';

import { provideLucideConfig } from '@lucide/angular';
import type { Decorator, Preview, StoryContext } from '@storybook/angular-vite';
import { applicationConfig } from '@storybook/angular-vite';

import { applyGlobals } from './apply-globals';
import { docsContainer } from './docs-container';
import './theme.scss';

type GlobalType = NonNullable<Preview['globalTypes']>[string];
type ToolbarConfig = NonNullable<GlobalType['toolbar']>;

// For stories, in Storybook and in the tests. On a docs page, `docs-container.ts` sets the page, and each story only its own
// box, so that a story with a fixed theme doesn't change the others.
const withGlobals: Decorator = (story, { globals, viewMode, canvasElement }) => {
    applyGlobals(globals, viewMode === 'docs' ? canvasElement : document.documentElement);

    return story();
};

// The line of our icons, and no ripple. Every app provides the same.
const rippleOptions = { disabled: true };
const noRipple = { provide: MAT_RIPPLE_GLOBAL_OPTIONS, useValue: rippleOptions };
const providers = [provideLucideConfig({ strokeWidth: 1.8 }), noRipple];
const withProviders = applicationConfig({ providers });

// An accessibility problem in any story fails the tests.
const a11y = { test: 'error' };
// No table of inputs on docs pages: for a Material component it also lists private fields. The pages link to its own docs.
const controls = { include: [] };
// The snippet on docs pages is the template of the story. Storybook's own is a whole component around it, and
// stays only for a story without a template.
const templateOf = (code: string, context: StoryContext): string =>
    context.originalStoryFn(context.args, context).template?.trim() ?? code;
const source = { type: 'code', language: 'html', transform: templateOf };
const docs = { container: docsContainer, controls, source };
const storySort = { order: ['Start here', 'Foundations', 'Material'] };
const options = { storySort };
const parameters = { a11y, docs, options };

const switchOf = (title: string, description: string, items: ToolbarConfig['items']): GlobalType => {
    const toolbar = { title, items, dynamicTitle: true };
    const globalType = { description, toolbar };

    return globalType;
};

const colorScheme = switchOf('Colour scheme', 'Light or dark', [
    { value: 'light', title: 'Light', icon: 'sun' },
    { value: 'dark', title: 'Dark', icon: 'moon' }
]);
const theme = switchOf('Theme', 'Brand or plain theme', [
    { value: 'brand', title: 'Brand', icon: 'browser' },
    { value: 'plain', title: 'Plain', icon: 'component' }
]);
const globalTypes = { colorScheme, theme };
// The tests override `colorScheme`: `vitest.config.ts` runs every story in light and in dark.
const initialGlobals = { colorScheme: 'light', theme: 'brand' };

const preview: Preview = { decorators: [withGlobals, withProviders], parameters, globalTypes, initialGlobals };

export default preview;
