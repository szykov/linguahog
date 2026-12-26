import type { ColourGroup } from './common/colour-group.type';

/** Material's roles, grouped as in its own docs. */
export const roleGroups: ColourGroup[] = [
    { title: 'Primary', names: ['primary', 'on-primary', 'primary-container', 'on-primary-container'] },
    { title: 'Secondary', names: ['secondary', 'on-secondary', 'secondary-container', 'on-secondary-container'] },
    { title: 'Tertiary', names: ['tertiary', 'on-tertiary', 'tertiary-container', 'on-tertiary-container'] },
    { title: 'Error', names: ['error', 'on-error', 'error-container', 'on-error-container'] },
    {
        title: 'Surface and outline',
        names: [
            'surface',
            'on-surface',
            'surface-variant',
            'on-surface-variant',
            'background',
            'on-background',
            'outline',
            'outline-variant'
        ]
    },
    {
        title: 'Surface levels',
        names: [
            'surface-container-lowest',
            'surface-container-low',
            'surface-container',
            'surface-container-high',
            'surface-container-highest',
            'surface-dim',
            'surface-bright',
            'surface-tint'
        ]
    },
    { title: 'Inverse', names: ['inverse-surface', 'inverse-on-surface', 'inverse-primary'] },
    { title: 'Shadow and scrim', names: ['shadow', 'scrim'] },
    {
        title: 'Fixed: the same in both modes',
        names: [
            'primary-fixed',
            'primary-fixed-dim',
            'on-primary-fixed',
            'on-primary-fixed-variant',
            'secondary-fixed',
            'secondary-fixed-dim',
            'on-secondary-fixed',
            'on-secondary-fixed-variant',
            'tertiary-fixed',
            'tertiary-fixed-dim',
            'on-tertiary-fixed',
            'on-tertiary-fixed-variant'
        ]
    }
];

export const ownGroups: ColourGroup[] = [
    { title: 'Clicked form', names: ['gold', 'on-gold', 'gold-pale'] },
    { title: 'Controls and panels', names: ['selected-tab', 'selected-row', 'disabled-text', 'close-circle', 'panel-line'] },
    {
        title: 'Landscape and hedgehog',
        names: ['ground', 'credits', 'drawing-line', 'leaf-dark', 'hedgehog-spines', 'hedgehog-face']
    }
];
