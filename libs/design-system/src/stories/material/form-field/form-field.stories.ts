import { Directive, inject } from '@angular/core';
import { MatError, MatFormField, MatHint, MatPrefix } from '@angular/material/form-field';
import { MatInput } from '@angular/material/input';

import { LucideCircleExclamationPoint, LucideSearch } from '@lucide/angular';
import type { Meta, StoryObj } from '@storybook/angular-vite';
import { moduleMetadata } from '@storybook/angular-vite';

import './form-field.scss';

/** Shows the error without a form behind the field. */
@Directive({ selector: '[lhShowError]' })
class ShowErrorDirective {
    public constructor() {
        inject(MatInput).errorState = true;
    }
}

const imports = [MatError, MatFormField, MatHint, MatInput, MatPrefix, LucideCircleExclamationPoint, LucideSearch, ShowErrorDirective];

const meta: Meta<MatFormField> = {
    title: 'Material/Form field',
    component: MatFormField,
    decorators: [moduleMetadata({ imports })]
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
            <label class="lh-text--label-large form-field-label--disabled" for="fixed-email">Email</label>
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

export const Multiline: Story = { render: () => multiline };
