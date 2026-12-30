import { Component } from '@angular/core';
import { MatButton, MatIconButton } from '@angular/material/button';
import { MatCard } from '@angular/material/card';
import { MatChipListbox, MatChipOption } from '@angular/material/chips';

import { LucideVolume2 } from '@lucide/angular';

/** Every Material component the card may use, with the styles of the card. Add each new one here. Only for stories. */
@Component({
    selector: 'lh-all-parts',
    imports: [LucideVolume2, MatButton, MatCard, MatChipListbox, MatChipOption, MatIconButton],
    template: `
        <mat-card class="lh-card--window">
            <button matButton="text" type="button">Text</button>
            <button matButton="outlined" type="button">Outlined</button>
            <button matButton="filled" type="button">Filled</button>
            <button matButton="tonal" type="button">Tonal</button>
            <button matButton="elevated" type="button">Elevated</button>
            <button disabled matButton="filled" type="button">Disabled</button>
            <button aria-label="Play" matIconButton type="button"><svg lucideVolume2></svg></button>
            <mat-chip-listbox aria-label="Word class" hideSingleSelectionIndicator>
                <mat-chip-option selected>Adjective</mat-chip-option>
                <mat-chip-option>Noun</mat-chip-option>
                <mat-chip-option disabled>Verb</mat-chip-option>
            </mat-chip-listbox>
        </mat-card>
    `,
    styleUrl: './word-card.component.scss'
})
export class AllPartsComponent {}
