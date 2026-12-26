import shared from '../../eslint.config.mjs';

export default [
    ...shared,
    {
        // WXT loads these files by name, so nothing imports them.
        files: ['entrypoints/**'],
        rules: { 'local/no-unused-exports': 'off' }
    }
];
