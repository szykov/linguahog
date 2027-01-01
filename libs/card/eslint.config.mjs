import shared from '../../eslint.config.mjs';

/** Angular Material modules that open an overlay. The card must not use them. */
const overlayModules = [
    'autocomplete',
    'bottom-sheet',
    'datepicker',
    'dialog',
    'menu',
    'select',
    'snack-bar',
    'timepicker',
    'tooltip'
];

export default [
    ...shared,
    {
        // Keeps overlays out of the card.
        files: ['**/*.ts'],
        rules: {
            'no-restricted-imports': [
                'error',
                {
                    patterns: [
                        {
                            group: [
                                '@angular/cdk/overlay',
                                '@angular/cdk/dialog',
                                ...overlayModules.map((name) => `@angular/material/${name}`)
                            ],
                            message: 'Overlays render in the page body, outside the card and its styles.'
                        }
                    ]
                }
            ]
        }
    }
];
