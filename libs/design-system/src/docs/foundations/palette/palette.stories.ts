import type { Meta, StoryObj } from '@storybook/angular-vite';
import { expect } from 'storybook/test';

import { tokensIn } from '../tokens';
import paletteTheme from './palette-theme.scss?inline';
import './palette.scss';

const meta: Meta = { title: 'Foundations/Palette' };

export default meta;

const strip = (title: string, tones: [string, string][]): string => {
    const cells = tones.map(
        ([tone, value]) => `<li class="palette__cell" style="--shown: ${value}" title="${title} ${tone}: ${value}">${tone}</li>`
    );

    return `
        <section class="palette__row">
            <h3 class="palette__title">${title}</h3>
            <ul class="palette__cells">${cells.join('')}</ul>
        </section>`;
};

const allNeutral = tokensIn('neutral-');
const neutral = allNeutral.filter(([tone]) => !tone.startsWith('variant'));
const strips = [
    strip('Primary', tokensIn('primary-')),
    strip('Secondary', tokensIn('secondary-')),
    strip('Neutral', neutral),
    strip('Neutral variant', tokensIn('neutral-variant-')),
    strip('Error', tokensIn('error-'))
];
const story = { template: `<div class="palette">${strips.join('')}</div>` };

export const Palette: StoryObj = {
    render: () => story,
    play: async () => {
        // Material's violet, which `mat.theme` uses without an error when the palette lacks a step.
        await expect(paletteTheme).not.toContain('#7d00fa');

        // Also fails when a tone is missing further down, and when a new Angular Material adds a role we have not set.
        const pairs = paletteTheme.matchAll(/--mat-sys-([\w-]+): light-dark\(#[\da-f]{3,6}, #[\da-f]{3,6}\)/gu);
        const materialRoles = Array.from(pairs, ([, role]) => role ?? '');
        const ourRoles = tokensIn('role-').map(([role]) => role);

        await expect(ourRoles.toSorted()).toEqual(materialRoles.toSorted());
    }
};
