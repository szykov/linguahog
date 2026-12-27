import type { Globals } from 'storybook/internal/types';

/**
 * Sets the colour scheme and the theme picked in the toolbar on an element. Normally that is the root element, because
 * menus and dialogs open at the end of the page, outside the story. `theme.scss` has the themes.
 */
export const applyGlobals = (globals: Globals, element = document.documentElement): 'dark' | 'light' => {
    const scheme = globals['colorScheme'] === 'dark' ? 'dark' : 'light';

    element.style.colorScheme = scheme;
    element.dataset['lhTheme'] = globals['theme'] === 'plain' ? 'plain' : 'brand';

    return scheme;
};
