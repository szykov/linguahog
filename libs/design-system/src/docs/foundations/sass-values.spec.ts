import { describe, expect, it } from 'vitest';

import materialTheme from './material-theme.scss?inline';
import paletteTheme from './palette-theme.scss?inline';
import { sassValues } from './sass-values';

const namesIn = (group: string): Set<string> => new Set(sassValues(group).map(([name]) => name));

// Angular Material gives no error in any of these cases.
describe('colour tokens', () => {
    it('keep Material from using its violet palette, as it does when a primary tone is missing', () => {
        expect(paletteTheme).toContain('--mat-sys-primary:');
        expect(paletteTheme).not.toContain('#7d00fa');
    });

    it('have every tone that a palette of Material has', () => {
        expect(namesIn('tone')).toStrictEqual(namesIn('material-tone'));
    });

    it('have exactly the colour roles of Material', () => {
        const materialRoles = Array.from(materialTheme.matchAll(/--mat-sys-([\w-]+): light-dark\(/gu), ([, role]) => role);

        expect(materialRoles).not.toHaveLength(0);
        expect(namesIn('role')).toStrictEqual(new Set(materialRoles));
    });
});
