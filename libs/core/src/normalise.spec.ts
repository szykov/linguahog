import { describe, expect, it } from 'vitest';

import { normalise } from './normalise';

describe('normalise', () => {
    it('lowercases and trims', () => {
        expect(normalise(' Jakker ')).toBe('jakker');
    });

    it('joins a letter and its combining mark into one character', () => {
        expect(normalise('A\u030A')).toBe('\u00E5');
    });
});
