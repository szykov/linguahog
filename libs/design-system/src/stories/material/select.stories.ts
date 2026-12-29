import { Directive, afterNextRender, inject } from '@angular/core';
import { MatFormField } from '@angular/material/form-field';
import { MatOption, MatSelect } from '@angular/material/select';

import type { Meta, StoryObj } from '@storybook/angular-vite';
import { moduleMetadata } from '@storybook/angular-vite';

const description = `
One answer out of 5 or more choices.

### When to use it

- **Use it** for 5 or more choices.
- **For 2 to 4 choices,** use radio buttons, or a button toggle if it switches what the page shows.
- **For a long list that people type into,** use Autocomplete.

### How to write one

- **In a form field,** always with \`appearance="outline"\`. The Form field page has the rest: where it lies, its hint and its error.
- **The label is a \`span\` above the box** with an \`id\`. Point to it with \`aria-labelledby\` on \`mat-select\`. A \`<label for>\` doesn't work here, because Material's select isn't an input.

### On the word card

No. Its list opens in an overlay, and the plain theme leaves it out.

### What we change

- In \`src/styles/theme/material/components/_select.scss\`, with \`mat.select-overrides\`: the shadow of the list, and the colour of the arrow and of a disabled select.
- In \`_option.scss\` beside it, with \`mat.option-overrides\`: the rows, also when selected. Autocomplete has the same rows.
- In \`_form-field.scss\`: the box.

### What Material decides

The list has 4 px corners and is square where it touches the box. Rows are at least 48 px high. The arrow is Material's small triangle, not our \`lucideChevronDown\`. There is no token for any of these.

### Links

- [Material Design 3: menus](https://m3.material.io/components/menus/overview)
- [Angular Material: select](https://material.angular.dev/components/select/overview)
`;

/** Opens the list as soon as the story shows. */
@Directive({ selector: '[lhOpenAtOnce]' })
class OpenAtOnceDirective {
    public constructor() {
        const select = inject(MatSelect);

        afterNextRender(() => {
            select.focus();
            select.open();
        });
    }
}

const imports = [MatFormField, MatOption, MatSelect, OpenAtOnceDirective];
const component = { component: description };
const docs = { description: component };
const parameters = { docs };

const meta: Meta<MatSelect> = {
    title: 'Material/Select',
    component: MatSelect,
    tags: ['autodocs'],
    decorators: [moduleMetadata({ imports })],
    parameters
};

export default meta;

type Story = StoryObj<MatSelect>;

const select = {
    template: `
        <div style="display: flex; flex-direction: column; gap: 8px; max-width: 320px; padding: 24px; background: var(--mat-sys-surface-container)">
            <span class="lh-text--label-large" id="language">Translate into</span>
            <mat-form-field appearance="outline" subscriptSizing="dynamic">
                <mat-select aria-labelledby="language" value="en">
                    <mat-option value="en">English</mat-option>
                    <mat-option value="da">Danish</mat-option>
                    <mat-option value="de">German</mat-option>
                    <mat-option value="fr">French</mat-option>
                    <mat-option value="fi">Finnish</mat-option>
                </mat-select>
            </mat-form-field>
        </div>`
};

export const Default: Story = { render: () => select };

const open = {
    template: `
        <div style="display: flex; flex-direction: column; gap: 8px; max-width: 320px; padding: 24px; background: var(--mat-sys-surface-container)">
            <span class="lh-text--label-large" id="open-language">Translate into</span>
            <mat-form-field appearance="outline" subscriptSizing="dynamic">
                <mat-select lhOpenAtOnce aria-labelledby="open-language" value="en">
                    <mat-option value="en">English</mat-option>
                    <mat-option value="da">Danish</mat-option>
                    <mat-option value="de">German</mat-option>
                    <mat-option value="fr">French</mat-option>
                    <mat-option value="fi">Finnish</mat-option>
                </mat-select>
            </mat-form-field>
        </div>`
};

/** Not on the docs page: its list would lie over the other stories. */
export const Open: Story = { tags: ['!autodocs'], render: () => open };

const disabled = {
    template: `
        <div style="display: flex; flex-direction: column; gap: 8px; max-width: 320px; padding: 24px; background: var(--mat-sys-surface-container)">
            <span class="lh-text--label-large" id="fixed-language" style="color: var(--lh-disabled-text)">Translate into</span>
            <mat-form-field appearance="outline" subscriptSizing="dynamic">
                <mat-select aria-labelledby="fixed-language" value="en" disabled>
                    <mat-option value="en">English</mat-option>
                    <mat-option value="da">Danish</mat-option>
                    <mat-option value="de">German</mat-option>
                    <mat-option value="fr">French</mat-option>
                    <mat-option value="fi">Finnish</mat-option>
                </mat-select>
            </mat-form-field>
        </div>`
};

export const Disabled: Story = { render: () => disabled };
