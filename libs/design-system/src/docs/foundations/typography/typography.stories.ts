import { MatCardModule } from '@angular/material/card';

import type { Meta, StoryObj } from '@storybook/angular-vite';
import { moduleMetadata } from '@storybook/angular-vite';

import values from './text-styles.module.scss';
import './typography.scss';

const meta: Meta = { title: 'Foundations/Typography', decorators: [moduleMetadata({ imports: [MatCardModule] })] };

export default meta;

/** Style, language and text. */
const samples = [
    ['display-large', 'en', 'Look up a word'],
    ['display-medium', 'da', 'Slå et ord op'],
    ['display-small', 'de', 'Schlag ein Wort nach'],
    ['headline-large', 'ru', 'Найди́ сло́во'],
    ['headline-medium', 'en', 'Saved words'],
    ['headline-small', 'en', 'Delete your account?'],
    ['title-large', 'en', 'Appearance'],
    ['title-medium', 'en', 'All forms'],
    ['title-small', 'en', 'Meanings'],
    ['body-large', 'da', 'Hun er stærkere end mig.'],
    ['body-medium', 'en', 'She is stronger than me.'],
    ['body-small', 'en', '1–10 of 64'],
    ['label-large', 'en', 'Add a language'],
    ['label-medium', 'en', 'Normal'],
    ['label-small', 'en', '4 new']
];

const board = (mode: 'page' | 'word-card'): string => {
    const rows = samples.map(([name, lang, text]) => {
        const valueOf = (part: string): string => values[`${mode}-${name}-${part}`] ?? '';

        return `
            <div class="typography__row">
                <b>${name}</b>
                <span>${valueOf('size')} / ${valueOf('line-height')}, ${valueOf('weight')}</span>
                <span
                    class="typography__sample"
                    lang="${lang}"
                    style="--shown: var(--mat-sys-${name}); --shown-tracking: var(--mat-sys-${name}-tracking)"
                >${text}</span>
            </div>`;
    });

    return `
        <mat-card class="typography typography--${mode}" appearance="outlined">
            <mat-card-content>${rows.join('')}</mat-card-content>
        </mat-card>`;
};

const pagesStory = { template: board('page') };

export const Pages: StoryObj = { render: () => pagesStory };

const wordCardStory = { template: board('word-card') };

export const WordCard: StoryObj = { render: () => wordCardStory };
