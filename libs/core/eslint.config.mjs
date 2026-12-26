import shared from '../../eslint.config.mjs';

export default [
    ...shared,
    {
        // Keeps core free of Angular and of the other projects.
        files: ['**/*.ts'],
        rules: {
            'no-restricted-imports': [
                'error',
                {
                    patterns: [
                        { group: ['@angular/*', '@linguahog/*'], message: 'core is plain TypeScript and depends on no other project.' }
                    ]
                }
            ]
        }
    }
];
