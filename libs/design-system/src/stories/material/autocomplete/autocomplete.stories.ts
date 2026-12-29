import { Directive, afterNextRender, inject } from '@angular/core';
import { MatAutocomplete, MatAutocompleteTrigger, MatOption } from '@angular/material/autocomplete';
import { MatError, MatFormField, MatHint, MatPrefix } from '@angular/material/form-field';
import { MatInput } from '@angular/material/input';

import { LucideCircleExclamationPoint, LucideSearch } from '@lucide/angular';
import type { Meta, StoryObj } from '@storybook/angular-vite';
import { moduleMetadata } from '@storybook/angular-vite';

import { LanguageFieldComponent } from './language-field.component';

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

const meta: Meta<MatAutocomplete> = {
    title: 'Material/Autocomplete',
    component: MatAutocomplete,
    decorators: [moduleMetadata({ imports })]
};

export default meta;

type Story = StoryObj<MatAutocomplete>;

const languageField = { template: `<lh-language-field />` };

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

export const Open: Story = { render: () => open };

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

export const Error: Story = { render: () => error };
