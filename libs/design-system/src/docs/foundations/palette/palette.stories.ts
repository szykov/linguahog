import type { Meta, StoryObj } from '@storybook/angular-vite';
import { expect } from 'storybook/test';

import { sassValues } from '../sass-values';
import paletteTheme from './palette-theme.scss?inline';
import './palette.scss';

const meta: Meta = { title: 'Foundations/Palette' };

export default meta;

const template = `
    @for (palette of palettes; track palette.name) {
        <section class="palette">
            <h3>{{ palette.name }}</h3>
            <ul class="palette__tones">
                @for (tone of palette.tones; track tone.name) {
                    <li>
                        <div class="palette__swatch" [style.background]="tone.value"></div>
                        <b>{{ tone.name }}</b><br /><code>{{ tone.value }}</code>
                    </li>
                }
            </ul>
        </section>
    }`;

const tones = sassValues('tone').map(([key, value]) => {
    const [palette = '', name = ''] = key.split('__');

    const tone = { palette, name, value };

    return tone;
});

const palettes = Object.entries(Object.groupBy(tones, ({ palette }) => palette)).map(([name, group]) => {
    const palette = { name, tones: group };

    return palette;
});
const props = { palettes };
const story = { template, props };

export const Palette: StoryObj = {
    render: () => story,
    play: async () => {
        // Material's violet: `mat.theme` uses it, without an error, when a primary tone is missing.
        await expect(paletteTheme).not.toContain('#7d00fa');

        // A tone missing from another palette gives no error either, so compare the names of all tones.
        const namesIn = (group: string): Set<string> => new Set(sassValues(group).map(([name]) => name));

        await expect(namesIn('tone')).toEqual(namesIn('material-tone'));
    }
};
