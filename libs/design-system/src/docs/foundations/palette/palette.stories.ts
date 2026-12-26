import { MatCardModule } from '@angular/material/card';

import type { Meta, StoryObj } from '@storybook/angular-vite';
import { moduleMetadata } from '@storybook/angular-vite';
import { expect } from 'storybook/test';

import { coloursIn } from '../colours';
import paletteTheme from './palette-theme.scss?inline';
import './palette.scss';

const meta: Meta = { title: 'Foundations/Palette', decorators: [moduleMetadata({ imports: [MatCardModule] })] };

export default meta;

const strip = (title: string, tones: [string, string][]): string => {
    const cells = tones.map(
        ([tone, value]) => `<li class="palette__cell" style="--shown: ${value}" title="${title} ${tone}: ${value}">${tone}</li>`
    );

    return `
        <div class="palette__row">
            <b>${title}</b>
            <ul class="palette__cells">${cells.join('')}</ul>
        </div>`;
};

const allNeutral = coloursIn('neutral-');
const neutral = allNeutral.filter(([tone]) => !tone.startsWith('variant'));
const strips = [
    strip('Primary', coloursIn('primary-')),
    strip('Secondary', coloursIn('secondary-')),
    strip('Neutral', neutral),
    strip('Neutral variant', coloursIn('neutral-variant-')),
    strip('Error', coloursIn('error-'))
];
const story = {
    template: `<mat-card class="palette" appearance="outlined"><mat-card-content>${strips.join('')}</mat-card-content></mat-card>`
};

export const Palette: StoryObj = {
    render: () => story,
    play: async () => {
        // Material's violet, which `mat.theme` uses without an error when the palette lacks a step.
        await expect(paletteTheme).not.toContain('#7d00fa');

        // Also fails when a tone is missing further down, and when a new Angular Material adds a role we have not set.
        const pairs = paletteTheme.matchAll(/--mat-sys-([\w-]+): light-dark\(#[\da-f]{3,6}, #[\da-f]{3,6}\)/gu);
        const materialRoles = Array.from(pairs, ([, role]) => role ?? '');
        const ourRoles = coloursIn('role-').map(([role]) => role);

        await expect(ourRoles.toSorted()).toEqual(materialRoles.toSorted());
    }
};
