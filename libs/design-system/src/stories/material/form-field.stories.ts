import { Directive, inject } from '@angular/core';
import { MatError, MatFormField, MatHint, MatPrefix } from '@angular/material/form-field';
import { MatInput } from '@angular/material/input';

import { LucideCircleExclamationPoint, LucideSearch } from '@lucide/angular';
import type { Meta, StoryObj } from '@storybook/angular-vite';
import { moduleMetadata } from '@storybook/angular-vite';

const description = `
The box around everything people type. Select and Autocomplete use it too.

### When to use it

- **Use it** for all typed text, on one line or several.
- **For one of 5 or more choices,** use Select. For a long list that people type into, use Autocomplete.

### How to write one

- **Always \`appearance="outline"\`.** We don't style Material's filled field.
- **Put it on \`surface-container\`,** where panels and page bodies are. The box is see-through, and Material has no token for its background.
- **The label is a normal \`<label>\` above the box,** with \`for\` and the \`id\` of the input. Never \`mat-label\`: it floats, and adds another text size.
- **Add \`subscriptSizing="dynamic"\`.** Without it, Material keeps an empty line under every field, and a hint of two lines covers what is below.
- **A longer text** is a \`textarea\` with \`rows\`.
- **The hint gets the colour \`on-surface-variant\`** on \`mat-hint\`: Material has no token for it.
- **An icon at the start** gets \`matIconPrefix\` and \`size="20"\`.

### Errors

- **In \`mat-error\`,** with the icon \`lucideCircleExclamationPoint\` before the sentence.
- **Say what is wrong, without blame:** "This address looks unfinished".
- **Material shows it** in place of the hint, once the field is invalid and people have left it. It also reads it aloud and connects it to the input. In the story, \`lhShowError\` stands in for the form: leave it out.

### On the word card

No. The plain theme leaves it out.

### What we change

In \`src/styles/theme/material/components/_form-field.scss\`, with \`mat.form-field-overrides\`: \`container-height\` and \`container-vertical-padding\`, which only work together, the colours of a disabled field, and the border of a field with an error on hover. The corners, the green border of a focused field and the size of hints are right with the theme alone. The space around an icon is in \`src/styles/theme/custom/_icon.scss\`.

### What Material decides

The hint and the error start 16 px in, in line with the text, and right under the box. There is no token for either.

### Links

- [Material Design 3: text fields](https://m3.material.io/components/text-fields/overview)
- [Angular Material: form field](https://material.angular.dev/components/form-field/overview)
- [Angular Material: input](https://material.angular.dev/components/input/overview)
`;

/** Shows the error without a form behind the field. */
@Directive({ selector: '[lhShowError]' })
class ShowErrorDirective {
    public constructor() {
        inject(MatInput).errorState = true;
    }
}

const imports = [MatError, MatFormField, MatHint, MatInput, MatPrefix, LucideCircleExclamationPoint, LucideSearch, ShowErrorDirective];
const component = { component: description };
const docs = { description: component };
const parameters = { docs };

const meta: Meta<MatFormField> = {
    title: 'Material/Form field',
    component: MatFormField,
    tags: ['autodocs'],
    decorators: [moduleMetadata({ imports })],
    parameters
};

export default meta;

type Story = StoryObj<MatFormField>;

const field = {
    template: `
        <div style="display: flex; flex-direction: column; gap: 8px; max-width: 320px; padding: 24px; background: var(--mat-sys-surface-container)">
            <label class="lh-text--label-large" for="email">Email</label>
            <mat-form-field appearance="outline" subscriptSizing="dynamic">
                <input matInput id="email" type="email" placeholder="you@example.com" />
                <mat-hint style="color: var(--mat-sys-on-surface-variant)">We send a sign-in link here</mat-hint>
            </mat-form-field>
        </div>`
};

export const Default: Story = { render: () => field };

const error = {
    template: `
        <div style="display: flex; flex-direction: column; gap: 8px; max-width: 320px; padding: 24px; background: var(--mat-sys-surface-container)">
            <label class="lh-text--label-large" for="unfinished-email">Email</label>
            <mat-form-field appearance="outline" subscriptSizing="dynamic">
                <input matInput id="unfinished-email" type="email" value="sergey@example" lhShowError />
                <mat-error style="display: flex">
                    <svg lucideCircleExclamationPoint size="20" style="flex: none; margin-inline-end: 8px"></svg>This address looks unfinished
                </mat-error>
            </mat-form-field>
        </div>`
};

export const Error: Story = { render: () => error };

const disabled = {
    template: `
        <div style="display: flex; flex-direction: column; gap: 8px; max-width: 320px; padding: 24px; background: var(--mat-sys-surface-container)">
            <label class="lh-text--label-large" for="fixed-email" style="color: var(--lh-disabled-text)">Email</label>
            <mat-form-field appearance="outline" subscriptSizing="dynamic">
                <input matInput id="fixed-email" type="email" value="sergey@example.com" disabled />
                <mat-hint style="color: var(--mat-sys-on-surface-variant)">Not editable</mat-hint>
            </mat-form-field>
        </div>`
};

export const Disabled: Story = { render: () => disabled };

const withIcon = {
    template: `
        <div style="display: flex; flex-direction: column; gap: 8px; max-width: 320px; padding: 24px; background: var(--mat-sys-surface-container)">
            <label class="lh-text--label-large" for="word">Find a word</label>
            <mat-form-field appearance="outline" subscriptSizing="dynamic">
                <svg lucideSearch matIconPrefix size="20"></svg>
                <input matInput id="word" type="search" placeholder="stærk" />
            </mat-form-field>
        </div>`
};

/** Search is the same box with an icon. */
export const WithIcon: Story = { render: () => withIcon };

const multiline = {
    template: `
        <div style="display: flex; flex-direction: column; gap: 8px; max-width: 320px; padding: 24px; background: var(--mat-sys-surface-container)">
            <label class="lh-text--label-large" for="note">My note</label>
            <mat-form-field appearance="outline" subscriptSizing="dynamic">
                <textarea matInput id="note" rows="3">Heard this at the market, about cheese</textarea>
            </mat-form-field>
        </div>`
};

/** A longer text is the same box, taller. */
export const Multiline: Story = { render: () => multiline };
