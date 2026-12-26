import type { LucideIconData } from '@lucide/angular';

/** The one icon that is not from Lucide: filled, because it is the main action on the word card. */
export const playIcon: LucideIconData = {
    name: 'play',
    node: [
        ['path', { d: 'M3 9h4l6-5v16l-6-5H3z', fill: 'currentColor', stroke: 'none' }],
        ['path', { d: 'M16.500 8.500a5 5 0 0 1 0 7M19 5.500a9 9 0 0 1 0 13' }]
    ]
};
