import shared from '../../eslint.config.mjs';

// Setting a rule again replaces it, so our entries go after those of the preset.
const isSyntaxRule = (config) => config.rules?.['no-restricted-syntax'];
const [, ...presetSyntax] = shared.findLast(isSyntaxRule).rules['no-restricted-syntax'];
const noPlay = 'No play tests in the design system: they would test Material, not our code.';

export default [
    ...shared,
    {
        // Every story is still rendered and checked for accessibility.
        files: ['src/**/*.stories.ts'],
        rules: {
            'no-restricted-syntax': [
                'error',
                ...presetSyntax,
                { selector: ":matches(Property[key.name='play'], Property[key.value='play'])", message: noPlay },
                { selector: "AssignmentExpression[left.property.name='play']", message: noPlay }
            ],
            'no-restricted-imports': ['error', { paths: [{ name: 'storybook/test', message: noPlay }] }]
        }
    },
    {
        // These stories show Sass values as plain HTML. There is no component to name.
        files: ['src/stories/foundations/**/*.stories.ts'],
        rules: { 'storybook/csf-component': 'off' }
    }
];
