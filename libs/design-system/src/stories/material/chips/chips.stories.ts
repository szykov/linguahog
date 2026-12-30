import { MatChipGrid, MatChipListbox, MatChipOption, MatChipRemove, MatChipRow } from '@angular/material/chips';

import { LucideX } from '@lucide/angular';
import type { Meta, StoryObj } from '@storybook/angular-vite';
import { moduleMetadata } from '@storybook/angular-vite';

const imports = [LucideX, MatChipGrid, MatChipListbox, MatChipOption, MatChipRemove, MatChipRow];

const meta: Meta<MatChipListbox> = {
    title: 'Material/Chips',
    component: MatChipListbox,
    decorators: [moduleMetadata({ imports })]
};

export default meta;

type Story = StoryObj<MatChipListbox>;

const oneChoice = {
    template: `
        <mat-chip-listbox aria-label="Word class" hideSingleSelectionIndicator>
            <mat-chip-option selected (selectionChange)="$event.isUserInput && $event.source.select()">Adjective</mat-chip-option>
            <mat-chip-option (selectionChange)="$event.isUserInput && $event.source.select()">Noun</mat-chip-option>
            <mat-chip-option (selectionChange)="$event.isUserInput && $event.source.select()">Verb</mat-chip-option>
        </mat-chip-listbox>`
};

export const OneChoice: Story = { render: () => oneChoice };

const removableTemplate = `
        <mat-chip-grid aria-label="Languages I’m learning">
            @for (language of languages; track language) {
                <mat-chip-row (removed)="languages.splice($index, 1)">
                    {{ language }}
                    <button matChipRemove type="button" [attr.aria-label]="'Remove ' + language"><svg lucideX size="16"></svg></button>
                </mat-chip-row>
            }
        </mat-chip-grid>`;

export const Removable: Story = {
    render: () => {
        // A new list each time, because removing a chip changes it.
        const props = { languages: ['Danish', 'German', 'French'] };
        const removable = { props, template: removableTemplate };

        return removable;
    }
};

const disabled = {
    template: `
        <mat-chip-listbox aria-label="Word class" hideSingleSelectionIndicator>
            <mat-chip-option selected (selectionChange)="$event.isUserInput && $event.source.select()">Adjective</mat-chip-option>
            <mat-chip-option disabled>Adverb</mat-chip-option>
        </mat-chip-listbox>`
};

export const Disabled: Story = { render: () => disabled };
