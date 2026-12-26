import { ChangeDetectionStrategy, Component, computed, input } from '@angular/core';

import type { ToneRow } from './common/tone-row.type';

// From this tone up, black text is easier to read on it than white.
const FIRST_LIGHT_TONE = 50;

/** Shows each palette as a strip, like the "Colour palette" board. Only for the Foundations pages. */
@Component({
    selector: 'lh-tone-strips',
    templateUrl: './tone-strips.component.html',
    styleUrl: './tone-strips.component.scss',
    changeDetection: ChangeDetectionStrategy.OnPush
})
export class ToneStripsComponent {
    public readonly rows = input.required<ToneRow[]>();

    protected readonly strips = computed(() => {
        return this.rows().map(({ title, tones }) => {
            const cells = tones.map(({ name, value }) => {
                const color = Number(name) < FIRST_LIGHT_TONE ? '#fff' : '#000';
                const cell = { name, hint: `${title} ${name}: ${value}`, style: `background: ${value}; color: ${color}` };

                return cell;
            });
            const strip = { title, cells };

            return strip;
        });
    });
}
