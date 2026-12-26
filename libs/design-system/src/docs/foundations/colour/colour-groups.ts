/** Material's roles, grouped as in its own docs. */
export const roleGroups: Record<string, string[]> = {
    Primary: ['primary', 'on-primary', 'primary-container', 'on-primary-container'],
    Secondary: ['secondary', 'on-secondary', 'secondary-container', 'on-secondary-container'],
    Tertiary: ['tertiary', 'on-tertiary', 'tertiary-container', 'on-tertiary-container'],
    Error: ['error', 'on-error', 'error-container', 'on-error-container'],
    'Surface and outline': [
        'surface',
        'on-surface',
        'surface-variant',
        'on-surface-variant',
        'background',
        'on-background',
        'outline',
        'outline-variant'
    ],
    'Surface levels': [
        'surface-container-lowest',
        'surface-container-low',
        'surface-container',
        'surface-container-high',
        'surface-container-highest',
        'surface-dim',
        'surface-bright',
        'surface-tint'
    ],
    Inverse: ['inverse-surface', 'inverse-on-surface', 'inverse-primary'],
    'Shadow and scrim': ['shadow', 'scrim'],
    'Fixed: the same in both modes': [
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
};

export const ownGroups: Record<string, string[]> = {
    'Clicked form': ['gold', 'on-gold', 'gold-pale'],
    'Controls and panels': ['selected-tab', 'selected-row', 'disabled-text', 'close-circle', 'panel-line'],
    'Landscape and hedgehog': ['ground', 'credits', 'drawing-line', 'leaf-dark', 'hedgehog-spines', 'hedgehog-face']
};
