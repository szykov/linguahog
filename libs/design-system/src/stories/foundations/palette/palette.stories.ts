import type { Meta, StoryObj } from '@storybook/angular-vite';

import { sassValues } from '../sass-values';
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

export const Palette: StoryObj = { render: () => story };
