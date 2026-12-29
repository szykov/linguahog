import { LiveAnnouncer } from '@angular/cdk/a11y';
import { ChangeDetectionStrategy, Component, computed, effect, inject, signal } from '@angular/core';
import { FormField, form, validate } from '@angular/forms/signals';
import { MatAutocomplete, MatAutocompleteTrigger, MatOption } from '@angular/material/autocomplete';
import { MatError, MatFormField, MatHint, MatPrefix } from '@angular/material/form-field';
import { MatInput } from '@angular/material/input';

import { LucideCircleExclamationPoint, LucideSearch } from '@lucide/angular';

const LANGUAGES = [
    'Danish',
    'Dutch',
    'English',
    'Finnish',
    'French',
    'Frisian',
    'German',
    'Icelandic',
    'Italian',
    'Norwegian',
    'Swedish'
];
const NOT_IN_LIST = { kind: 'notInList' };
const PAUSE_IN_TYPING_MS = 1000;

const findLanguage = (text: string): string | undefined => LANGUAGES.find((name) => name.toLowerCase() === text.trim().toLowerCase());

/** The working example of the Autocomplete page. */
@Component({
    selector: 'lh-language-field',
    imports: [
        FormField,
        LucideCircleExclamationPoint,
        LucideSearch,
        MatAutocomplete,
        MatAutocompleteTrigger,
        MatError,
        MatFormField,
        MatHint,
        MatInput,
        MatOption,
        MatPrefix
    ],
    template: `
        <label [for]="field.id" class="language-field__label">Add a language</label>
        <mat-form-field appearance="outline" subscriptSizing="dynamic">
            <svg lucideSearch matIconPrefix size="20"></svg>
            <input
                #field="matInput"
                [formField]="languageForm.language"
                [matAutocomplete]="list"
                matInput
                (blur)="useNameFromList()"
                (focus)="languageForm.language().reset()" />
            <mat-autocomplete #list="matAutocomplete">
                <!-- Without preventDefault, pressing a row counts as leaving the field and shows the error. -->
                @for (row of rows(); track row.name) {
                    <mat-option [value]="row.name" (mousedown)="$event.preventDefault()">
                        <span class="lh-autocomplete-typed">{{ row.typed }}</span>{{ row.rest }}
                    </mat-option>
                }
            </mat-autocomplete>
            @if (noMatchHint(); as hint) {
                <mat-hint aria-hidden="true" class="language-field__hint">{{ hint }}</mat-hint>
            }
            <mat-error class="language-field__error">
                <svg class="language-field__error-icon" lucideCircleExclamationPoint size="20"></svg>Pick a language from the list
            </mat-error>
        </mat-form-field>
    `,
    styleUrl: './language-field.component.scss',
    changeDetection: ChangeDetectionStrategy.OnPush
})
export class LanguageFieldComponent {
    private readonly announcer = inject(LiveAnnouncer);
    private readonly model = signal({ language: '' });

    protected readonly languageForm = form(this.model, (path) => {
        validate(path.language, ({ value }) => {
            const isFine = value().trim() === '' || findLanguage(value()) !== undefined;

            return isFine ? undefined : NOT_IN_LIST;
        });
    });

    protected readonly rows = computed(() => {
        const typed = this.model().language.trim();
        const { length } = typed;
        const matches = LANGUAGES.filter((name) => name.toLowerCase().startsWith(typed.toLowerCase()));

        return matches.map((name) => {
            const row = { name, typed: name.slice(0, length), rest: name.slice(length) };

            return row;
        });
    });

    protected readonly noMatchHint = computed(() => {
        const isTyping = !this.languageForm.language().touched();
        const hint = `No language matches “${this.model().language.trim()}”. We may not have it yet.`;

        return isTyping && this.rows().length === 0 ? hint : '';
    });

    public constructor() {
        effect((onCleanup) => {
            const hint = this.noMatchHint();

            if (hint === '') return;

            const pause = setTimeout(() => void this.announcer.announce(hint), PAUSE_IN_TYPING_MS);

            onCleanup(() => {
                clearTimeout(pause);
            });
        });
    }

    /** So "french" becomes "French". */
    protected useNameFromList(): void {
        const name = findLanguage(this.model().language);

        if (name !== undefined) this.model.set({ language: name });
    }
}
