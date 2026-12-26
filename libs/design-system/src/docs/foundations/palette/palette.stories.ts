import type { Meta, StoryObj } from '@storybook/angular-vite';
import { expect } from 'storybook/test';

import { tokensIn } from '../tokens';
import paletteTheme from './palette-theme.scss?inline';
import { ToneStripsComponent } from './tone-strips.component';

const allNeutral = tokensIn('neutral-', '');
const neutral = allNeutral.filter(({ name }) => !name.startsWith('variant'));

const rows = [
    { title: 'Primary', tones: tokensIn('primary-', '') },
    { title: 'Secondary', tones: tokensIn('secondary-', '') },
    { title: 'Neutral', tones: neutral },
    { title: 'Neutral variant', tones: tokensIn('neutral-variant-', '') },
    { title: 'Error', tones: tokensIn('error-', '') }
];
const args = { rows };

const meta: Meta<ToneStripsComponent> = { title: 'Foundations/Palette', component: ToneStripsComponent, args };

export default meta;

export const Palette: StoryObj<ToneStripsComponent> = {
    play: async () => {
        // Material's violet, which `mat.theme` uses without an error when the palette lacks a step.
        await expect(paletteTheme).not.toContain('#7d00fa');

        // Also fails when a tone is missing further down, and when a new Angular Material adds a role we have not set.
        const pairs = paletteTheme.matchAll(/--mat-sys-([\w-]+): light-dark\(#[\da-f]{3,6}, #[\da-f]{3,6}\)/gu);
        const materialRoles = Array.from(pairs, ([, role]) => role ?? '');
        const ourRoles = tokensIn('role-', '').map(({ name }) => name);

        await expect(ourRoles.toSorted()).toEqual(materialRoles.toSorted());
    }
};
