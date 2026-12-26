import { ChangeDetectionStrategy, Component, computed, input } from '@angular/core';

import type { ColourGroup } from './common/colour-group.type';
import type { ColourTile, TileGroup } from './common/colour-tile.type';
import type { Token } from './common/token.type';
import { textColourOn } from './text-colour';

const LIGHT_DARK = /^light-dark\((?<light>rgba?\([^)]*\)|[^,]+), (?<dark>.+)\)$/u;

/** Shows colours as tiles, in light and in dark, like the "Colour palette" board. Only for the Foundations pages. */
@Component({
    selector: 'lh-colour-board',
    templateUrl: './colour-board.component.html',
    styleUrl: './colour-board.component.scss',
    changeDetection: ChangeDetectionStrategy.OnPush
})
export class ColourBoardComponent {
    /** What the colours are, such as `roles`. */
    public readonly title = input.required<string>();
    /** What code puts before a name to read the colour, such as `--lh-`. */
    public readonly prefix = input.required<string>();
    public readonly tokens = input.required<Token[]>();
    public readonly groups = input.required<ColourGroup[]>();

    protected readonly boards = computed(() => {
        const light = { scheme: 'light', title: `Light ${this.title()}`, groups: this.groupsIn('light') };
        const dark = { scheme: 'dark', title: `Dark ${this.title()}`, groups: this.groupsIn('dark') };

        return [light, dark];
    });

    private groupsIn(scheme: 'dark' | 'light'): TileGroup[] {
        const tiles = this.tilesIn(scheme);

        return this.groups().map(({ title, names }) => {
            const group = { title, tiles: names.flatMap((name) => tiles.filter((tile) => tile.name === name)) };

            return group;
        });
    }

    private tilesIn(scheme: 'dark' | 'light'): ColourTile[] {
        const prefix = this.prefix();
        const names = this.tokens().map(({ name }) => name);

        return this.tokens().map(({ name, value: pair }) => {
            const value = LIGHT_DARK.exec(pair)?.groups?.[scheme] ?? pair;
            // `primary` and `on-primary` are each other's text colour.
            const partners = [`on-${name}`, name.replace(/^on-/u, '')];
            const partner = partners.find((other) => other !== name && names.includes(other));
            const plainText = textColourOn(value);
            const partnerText = `var(${prefix}${partner ?? ''})`;
            const text = partner === undefined ? plainText : partnerText;
            // The variable is read, not copied, so the tile also shows that the variable is set.
            const tile = { name, value, style: `background-color: var(${prefix}${name}); color: ${text}` };

            return tile;
        });
    }
}
