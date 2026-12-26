import type { Globals } from 'storybook/internal/types';

/** Sets the mode picked in the toolbar on the page. Material's colours follow `color-scheme`. */
export const applyColorScheme = (globals: Globals): 'dark' | 'light' => {
    const scheme = globals['colorScheme'] === 'dark' ? 'dark' : 'light';

    document.documentElement.style.colorScheme = scheme;

    return scheme;
};
