import type { DocsContainerProps } from '@storybook/addon-docs/blocks';
import { DocsContainer } from '@storybook/addon-docs/blocks';
import { GLOBALS_UPDATED, SET_GLOBALS } from 'storybook/internal/core-events';
import type { Globals } from 'storybook/internal/types';
import { addons } from 'storybook/preview-api';
import { themes } from 'storybook/theming';

import { applyColorScheme } from './color-scheme';

type GlobalsEvent = { readonly globals: Globals };

let theme = themes.light;

const followToolbar = ({ globals }: GlobalsEvent): void => {
    theme = themes[applyColorScheme(globals)];
};

// Decorators only run for stories, so a docs page without one would stay light. Storybook sends the first event when
// it starts and the second on each switch, and then renders the page again.
const channel = addons.getChannel();

channel.on(SET_GLOBALS, followToolbar);
channel.on(GLOBALS_UPDATED, followToolbar);

/** Makes docs pages follow the light/dark switch. */
export const docsContainer = (props: DocsContainerProps): ReturnType<typeof DocsContainer> => DocsContainer({ ...props, theme });
