import shared from '../../eslint.config.mjs';

// Angular Material modules that open an overlay. The card must not use them.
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
    },
    {
        // The `lh-` classes come from the design system, through the theme in the stylesheet of the card.
        files: ['**/*.html'],
        rules: {
            'lint-suite-angular-template/no-unstyled-classes': [
                'error',
                { globalStyles: ['../design-system/src/styles/_index.scss'] }
            ],
            // They have no base class: Material's own element is the base.
            'lint-suite-angular-template/no-modifier-without-base': ['error', { ignoreClassPatterns: ['^(js|qa|mat|cdk|mdc|lh)-'] }]
        }
    },
    {
        files: ['package.json'],
        rules: {
            // Only stylesheets import it, which this rule doesn't read.
            'modular-boundaries/dependency-checks': ['error', { ignoredDependencies: ['@linguahog/design-system'] }]
        }
    }
];
