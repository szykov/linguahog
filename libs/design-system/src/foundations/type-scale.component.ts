import { ChangeDetectionStrategy, Component } from '@angular/core';

type TypeStyle = {
    readonly name: string;
    readonly size: number;
    readonly line: number;
    readonly weight: number;
    readonly brand: boolean;
    readonly lang: string;
    readonly text: string;
};

// The values of the Typography board, in px. Kept apart from the Sass on purpose: the tests compare the two.
export const typeStyles: TypeStyle[] = [
    { name: 'display-large', size: 57, line: 64, weight: 600, brand: true, lang: 'en', text: 'Look up a word' },
    { name: 'display-medium', size: 45, line: 52, weight: 600, brand: true, lang: 'da', text: 'Slå et ord op' },
    { name: 'display-small', size: 36, line: 44, weight: 600, brand: true, lang: 'de', text: 'Schlag ein Wort nach' },
    { name: 'headline-large', size: 32, line: 40, weight: 600, brand: true, lang: 'ru', text: 'Найди\u0301 сло\u0301во' },
    { name: 'headline-medium', size: 28, line: 36, weight: 600, brand: true, lang: 'en', text: 'Saved words' },
    { name: 'headline-small', size: 28, line: 36, weight: 600, brand: true, lang: 'en', text: 'Delete your account?' },
    { name: 'title-large', size: 16, line: 24, weight: 600, brand: false, lang: 'en', text: 'Appearance' },
    { name: 'title-medium', size: 16, line: 24, weight: 600, brand: false, lang: 'en', text: 'All forms' },
    { name: 'title-small', size: 14, line: 20, weight: 600, brand: false, lang: 'en', text: 'Meanings' },
    { name: 'body-large', size: 16, line: 24, weight: 400, brand: false, lang: 'da', text: 'Hun er stærkere end mig.' },
    { name: 'body-medium', size: 14, line: 20, weight: 400, brand: false, lang: 'en', text: 'She is stronger than me.' },
    { name: 'body-small', size: 14, line: 20, weight: 400, brand: false, lang: 'en', text: '1–10 of 64' },
    { name: 'label-large', size: 14, line: 20, weight: 600, brand: false, lang: 'en', text: 'Add a language' },
    { name: 'label-medium', size: 14, line: 20, weight: 600, brand: false, lang: 'en', text: 'Normal' },
    { name: 'label-small', size: 14, line: 20, weight: 600, brand: false, lang: 'en', text: '4 new' }
];

/** Shows every text style, for pages and for the word card. For the Typography page only. */
@Component({
    selector: 'lh-type-scale',
    templateUrl: './type-scale.component.html',
    styleUrl: './type-scale.component.scss',
    changeDetection: ChangeDetectionStrategy.OnPush
})
export class TypeScaleComponent {
    protected readonly modes = ['page', 'word-card'];
    protected readonly styles = typeStyles;
}
