import type { Meta, StoryObj } from '@storybook/angular-vite';

import { sassValues } from '../sass-values';
import './typography.scss';

type Mode = 'page' | 'word-card';
type TextStyle = {
    readonly name: string;
    readonly lang: string;
    readonly text: string;
    readonly size: string;
    readonly lineHeight: string;
    readonly weight: string;
    readonly font: string;
    readonly tracking: string;
};
type TypographyProps = { readonly mode: Mode; readonly styles: TextStyle[] };

const meta: Meta = { title: 'Foundations/Typography' };

export default meta;

const template = `
    <table class="typography-table typography-table--{{ mode }}">
        <thead>
            <tr>
                <th scope="col">Name</th>
                <th scope="col">Size</th>
                <th scope="col">Line height</th>
                <th scope="col">Weight</th>
                <th scope="col">Example</th>
            </tr>
        </thead>
        <tbody>
            @for (style of styles; track style.name) {
                <tr>
                    <th scope="row"><code>{{ style.name }}</code></th>
                    <td>{{ style.size }}</td>
                    <td>{{ style.lineHeight }}</td>
                    <td>{{ style.weight }}</td>
                    <td [lang]="style.lang" [style.font]="style.font" [style.letter-spacing]="style.tracking">{{ style.text }}</td>
                </tr>
            }
        </tbody>
    </table>`;

/** Style, language and text. */
const examples = [
    ['display-large', 'da', 'Slå et ord op'],
    ['display-medium', 'en', 'Look up a word'],
    ['display-small', 'de', 'Schlag ein Wort nach'],
    ['headline-large', 'en', 'Saved words'],
    ['headline-medium', 'ru', 'Найди́ сло́во'],
    ['headline-small', 'en', 'Delete your account?'],
    ['title-large', 'en', 'Appearance'],
    ['title-medium', 'en', 'All forms'],
    ['title-small', 'en', 'Meanings'],
    ['body-large', 'da', 'Hun er stærkere end mig.'],
    ['body-medium', 'en', 'Danish adjective, 2 meanings'],
    ['body-small', 'en', '1–10 of 64'],
    ['label-large', 'en', 'Add a language'],
    ['label-medium', 'en', 'Normal'],
    ['label-small', 'en', '4 new']
] as const;

const propsOf = (mode: Mode): TypographyProps => {
    const values = new Map(sassValues(mode));

    const styles = examples.map(([name, lang, text]): TextStyle => {
        const style = {
            name,
            lang,
            text,
            size: values.get(`${name}-size`) ?? '',
            lineHeight: values.get(`${name}-line-height`) ?? '',
            weight: values.get(`${name}-weight`) ?? '',
            font: `var(--mat-sys-${name})`,
            tracking: `var(--mat-sys-${name}-tracking)`
        };

        return style;
    });

    const props = { mode, styles };

    return props;
};

const pagesStory = { template, props: propsOf('page') };

export const Pages: StoryObj = { render: () => pagesStory };

const wordCardStory = { template, props: propsOf('word-card') };

export const WordCard: StoryObj = { render: () => wordCardStory };
