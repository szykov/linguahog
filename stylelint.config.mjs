import { stylelint } from 'lint-suite/stylelint';

export default {
    ...stylelint,
    overrides: [
        ...stylelint.overrides,
        // Our own rules come after the preset, so they win. `ts` covers styles written inside components.
        {
            files: ['**/*.{css,scss,ts}'],
            rules: {
                // Material's class names and variables can change in any release. Its Sass mixins are the supported way.
                'selector-disallowed-list': [
                    ['/\\.mat-/'],
                    {
                        message:
                            'Do not style Material classes. Use the overrides mixin of the component, such as mat.button-overrides.'
                    }
                ],
                // Only setting them is banned. To read one in Sass, use its variable, such as `lh.$color-primary`.
                'property-disallowed-list': [
                    ['/^--mat-/'],
                    {
                        message:
                            'Do not set Material variables by hand. Use mat.theme-overrides or the overrides mixin of the component.'
                    }
                ]
            }
        }
    ]
};
