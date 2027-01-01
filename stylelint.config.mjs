import { stylelint as preset } from 'lint-suite/stylelint';
import stylelint from 'stylelint';

const { createPlugin, utils } = stylelint;
const noHandwrittenVariables = 'linguahog/no-handwritten-variables';
const messages = utils.ruleMessages(noHandwrittenVariables, {
    rejected: (variable) =>
        `Do not write ${variable} by hand, because a typo in it builds without an error. Use the Sass variable, such as lh.$color-primary. The design system has Material's in variables/_system.scss and ours in variables/_extended.scss.`
});

/** Reports `var(--mat-sys-…)`, and `var(--lh-…)`, which nothing sets. Stylelint's own rules miss values passed to a mixin. */
const reportHandwrittenVariables = (enabled) => (root, result) => {
    if (!utils.validateOptions(result, noHandwrittenVariables, { actual: enabled, possible: [true] })) return;

    const check = (node, value) => {
        const variables = new Set(value.match(/var\(\s*--(?:mat-sys|lh)-[^,)]*\)?/g));

        for (const variable of variables) {
            utils.report({ result, ruleName: noHandwrittenVariables, message: messages.rejected(variable), node, word: variable });
        }
    };

    root.walkDecls((declaration) => check(declaration, declaration.value));
    root.walkAtRules((atRule) => check(atRule, atRule.params));
};

reportHandwrittenVariables.ruleName = noHandwrittenVariables;
reportHandwrittenVariables.messages = messages;

export default {
    ...preset,
    // Here and not in a file of its own, because Nx watches only this one.
    plugins: [createPlugin(noHandwrittenVariables, reportHandwrittenVariables)],
    overrides: [
        ...preset.overrides,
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
                // Only setting them is banned. To read one of `--mat-sys-*`, use its Sass variable, see below.
                'property-disallowed-list': [
                    ['/^--mat-/'],
                    {
                        message:
                            'Do not set Material variables by hand. Use mat.theme-overrides or the overrides mixin of the component.'
                    }
                ]
            }
        },
        {
            files: ['**/*.scss'],
            rules: { [noHandwrittenVariables]: true }
        },
        {
            // The list of the Sass variables, and the mixin `text`, which builds the name from a variable and checks it.
            files: ['libs/design-system/src/styles/variables/_system.scss', 'libs/design-system/src/styles/variables/_typescale.scss'],
            rules: { [noHandwrittenVariables]: null }
        }
    ]
};
