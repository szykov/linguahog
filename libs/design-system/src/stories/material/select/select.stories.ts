import { Directive, afterNextRender, inject } from '@angular/core';
import { MatFormField } from '@angular/material/form-field';
import { MatOption, MatSelect } from '@angular/material/select';

import type { Meta, StoryObj } from '@storybook/angular-vite';
import { moduleMetadata } from '@storybook/angular-vite';

import './select.scss';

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

const meta: Meta<MatSelect> = {
    title: 'Material/Select',
    component: MatSelect,
    decorators: [moduleMetadata({ imports })]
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

export const Open: Story = { render: () => open };

const disabled = {
    template: `
        <div style="display: flex; flex-direction: column; gap: 8px; max-width: 320px; padding: 24px; background: var(--mat-sys-surface-container)">
            <span class="lh-text--label-large select-label--disabled" id="fixed-language">Translate into</span>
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
