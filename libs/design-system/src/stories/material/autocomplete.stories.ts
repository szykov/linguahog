import { Directive, afterNextRender, inject } from '@angular/core';
import { MatAutocomplete, MatAutocompleteTrigger, MatOption } from '@angular/material/autocomplete';
import { MatError, MatFormField, MatHint, MatPrefix } from '@angular/material/form-field';
import { MatInput } from '@angular/material/input';

import { LucideCircleExclamationPoint, LucideSearch } from '@lucide/angular';
import type { Meta, StoryObj } from '@storybook/angular-vite';
import { moduleMetadata } from '@storybook/angular-vite';

import { LanguageFieldComponent } from './language-field.component';

const description = `
A field with a long list. People type, and the list shows what matches.

### When to use it

- **Use it** for a long list that people type into, such as adding a language.
- **For a short list,** use Select, from 5 choices. For 2 to 4, use radio buttons, or a button toggle if it switches what the page shows.

### How to write one

The first story works: its code is in \`src/stories/material/language-field.component.ts\`. The others are fixed pictures of one moment. The Form field page has the rules for the box, its label and its error.

- **The letters people typed are semibold in each row.** Split the name in two and put our class \`lh-autocomplete-typed\` on the first part. Never build the row from an HTML string.
- **Keep the focus in the field while people press a row:** call \`preventDefault()\` on its \`mousedown\`. Otherwise the field counts as left, and the error shows until the click is done.

### No match

- **While people type,** a normal hint says so, with their letters: "No language matches “Klin”. We may not have it yet." It isn't an error, because they may still be typing.
- **Say the hint aloud** with \`LiveAnnouncer\` once they stop typing. Material would read it aloud after every letter, so also put \`aria-hidden="true"\` on the hint. It still describes the input.
- **When they leave the field without a match,** it becomes an error: "Pick a language from the list". Material reads errors aloud itself. The error goes away again when they come back to the field.
- **Material closes the list** when it has no rows. Don't add a disabled row to keep it open: its grey text is too faint to read.

### On the word card

No. Its list opens in an overlay, and the plain theme leaves it out.

### What we change

- In \`src/styles/theme/material/components/_autocomplete.scss\`, with \`mat.autocomplete-overrides\`: the shadow of the list. The class for the semibold letters is there too. The 9 px corners come from the theme.
- In \`_option.scss\` beside it, with \`mat.option-overrides\`: the rows, also when selected. Select has the same rows.
- In \`_form-field.scss\`: the box.

### What Material decides

The list is square where it touches the box, and rows are at least 48 px high. There is no token for either.

### Links

- [Material Design 3: text fields](https://m3.material.io/components/text-fields/overview)
- [Angular Material: autocomplete](https://material.angular.dev/components/autocomplete/overview)
`;

/** Opens the list as soon as the story shows. */
@Directive({ selector: '[lhOpenAtOnce]' })
class OpenAtOnceDirective {
    public constructor() {
        const trigger = inject(MatAutocompleteTrigger);
        const input = inject(MatInput);

        afterNextRender(() => {
            input.focus();
            trigger.openPanel();
        });
    }
}

/** Shows the error without a form behind the field. */
@Directive({ selector: '[lhShowError]' })
class ShowErrorDirective {
    public constructor() {
        inject(MatInput).errorState = true;
    }
}

const imports = [
    LanguageFieldComponent,
    MatAutocomplete,
    MatAutocompleteTrigger,
    MatError,
    MatFormField,
    MatHint,
    MatInput,
    MatOption,
    MatPrefix,
    OpenAtOnceDirective,
    ShowErrorDirective,
    LucideCircleExclamationPoint,
    LucideSearch
];
const component = { component: description };
const docs = { description: component };
const parameters = { docs };

const meta: Meta<MatAutocomplete> = {
    title: 'Material/Autocomplete',
    component: MatAutocomplete,
    tags: ['autodocs'],
    decorators: [moduleMetadata({ imports })],
    parameters
};

export default meta;

type Story = StoryObj<MatAutocomplete>;

const languageField = { template: `<lh-language-field />` };

/** Try it: type "Fr", then "Klin", then leave the field. */
export const Default: Story = { render: () => languageField };

const open = {
    template: `
        <div style="display: flex; flex-direction: column; gap: 8px; max-width: 320px; padding: 24px; background: var(--mat-sys-surface-container)">
            <label class="lh-text--label-large" for="open-language">Add a language</label>
            <mat-form-field appearance="outline" subscriptSizing="dynamic">
                <svg lucideSearch matIconPrefix size="20"></svg>
                <input matInput lhOpenAtOnce id="open-language" value="Fr" [matAutocomplete]="list" />
                <mat-autocomplete #list="matAutocomplete">
                    <mat-option value="French"><span class="lh-autocomplete-typed">Fr</span>ench</mat-option>
                    <mat-option value="Frisian"><span class="lh-autocomplete-typed">Fr</span>isian</mat-option>
                </mat-autocomplete>
            </mat-form-field>
        </div>`
};

/** Not on the docs page: its list would lie over the other stories. */
export const Open: Story = { tags: ['!autodocs'], render: () => open };

const noMatch = {
    template: `
        <div style="display: flex; flex-direction: column; gap: 8px; max-width: 320px; padding: 24px; background: var(--mat-sys-surface-container)">
            <label class="lh-text--label-large" for="unknown-language">Add a language</label>
            <mat-form-field appearance="outline" subscriptSizing="dynamic">
                <svg lucideSearch matIconPrefix size="20"></svg>
                <input matInput id="unknown-language" value="Klin" [matAutocomplete]="list" />
                <mat-autocomplete #list="matAutocomplete" />
                <mat-hint aria-hidden="true" style="color: var(--mat-sys-on-surface-variant)">No language matches “Klin”. We may not have it yet.</mat-hint>
            </mat-form-field>
        </div>`
};

/** While people may still be typing. */
export const NoMatch: Story = { render: () => noMatch };

const error = {
    template: `
        <div style="display: flex; flex-direction: column; gap: 8px; max-width: 320px; padding: 24px; background: var(--mat-sys-surface-container)">
            <label class="lh-text--label-large" for="wrong-language">Add a language</label>
            <mat-form-field appearance="outline" subscriptSizing="dynamic">
                <svg lucideSearch matIconPrefix size="20"></svg>
                <input
                    matInput
                    id="wrong-language"
                    value="Klin"
                    [matAutocomplete]="list"
                    lhShowError
                />
                <mat-autocomplete #list="matAutocomplete" />
                <mat-error style="display: flex">
                    <svg lucideCircleExclamationPoint size="20" style="flex: none; margin-inline-end: 8px"></svg>Pick a language from the list
                </mat-error>
            </mat-form-field>
        </div>`
};

/** After people left the field without a match. */
export const Error: Story = { render: () => error };
