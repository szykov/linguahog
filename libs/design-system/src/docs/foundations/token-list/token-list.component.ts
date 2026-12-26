import { ChangeDetectionStrategy, Component, computed, input } from '@angular/core';

import type { Token } from '../common/token.type';
import type { SampleProperty } from './common/sample-property.type';

/** Lists tokens with a sample, name and value. Only for the Foundations pages, so `index.ts` does not export it. */
@Component({
    selector: 'lh-token-list',
    templateUrl: './token-list.component.html',
    styleUrl: './token-list.component.scss',
    changeDetection: ChangeDetectionStrategy.OnPush
})
export class TokenListComponent {
    public readonly tokens = input.required<Token[]>();
    public readonly property = input.required<SampleProperty>();

    protected readonly rows = computed(() => {
        const property = this.property();

        return this.tokens().map(({ name, value }) => {
            const row = { name, value, style: `${property}: ${value}` };

            return row;
        });
    });
}
