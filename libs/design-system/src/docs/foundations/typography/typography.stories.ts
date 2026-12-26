import { MatCardModule } from '@angular/material/card';

import type { Meta, StoryObj } from '@storybook/angular-vite';
import { moduleMetadata } from '@storybook/angular-vite';

import './typography.scss';

// The page brings its own margin.
const parameters = { layout: 'fullscreen' };

const meta: Meta = {
    title: 'Foundations/Typography',
    decorators: [moduleMetadata({ imports: [MatCardModule] })],
    parameters
};

export default meta;

const websiteAndWordCard = {
    template: `
        <div class="typography typography__columns">
            <mat-card class="typography__panel typography--page" appearance="filled">
                <mat-card-header><mat-card-title>On the website</mat-card-title></mat-card-header>
                <mat-card-content>
                    <p>Titles and saved words in Literata, the rest in the computer’s font. Sizes in rem.</p>
                    <div style="font: var(--mat-sys-display-large)">Look up a word where you read it</div>
                    <p>57/64, semibold</p>
                    <div style="font: var(--mat-sys-display-small)">Saved words</div>
                    <p>36/44, semibold</p>
                    <div style="font: var(--mat-sys-headline-medium)" lang="da">stærk</div>
                    <p>28/36, semibold</p>
                    <div style="font: var(--mat-sys-body-large)">I’ll stop underlining it on the pages you read.</div>
                    <p>16/24, regular</p>
                    <div><span style="font: var(--mat-sys-label-large)">Add a language</span> 64 of 100</div>
                    <p>14/20, semibold and regular</p>
                </mat-card-content>
            </mat-card>
            <mat-card class="typography__panel typography--word-card" appearance="filled">
                <mat-card-header><mat-card-title>On other people’s websites</mat-card-title></mat-card-header>
                <mat-card-content>
                    <p>Everything in the computer’s font, Segoe UI first. Sizes in px.</p>
                    <div style="font: var(--mat-sys-headline-medium)">strong, spicy</div>
                    <p>28/36, semibold</p>
                    <div style="font: var(--mat-sys-body-large)" lang="da">Hun er stærkere end mig.</div>
                    <p>16/24, regular</p>
                    <div><span style="font: var(--mat-sys-label-large)">Meanings</span> Danish adjective</div>
                    <p>14/20, semibold and regular</p>
                </mat-card-content>
            </mat-card>
        </div>`
};

export const WebsiteAndWordCard: StoryObj = { render: () => websiteAndWordCard };

const styles = [
    { name: 'display-large', size: 57, line: 64, lang: 'en', text: 'Look up a word' },
    { name: 'display-medium', size: 45, line: 52, lang: 'da', text: 'Slå et ord op' },
    { name: 'display-small', size: 36, line: 44, lang: 'de', text: 'Schlag ein Wort nach' },
    { name: 'headline-large', size: 32, line: 40, lang: 'ru', text: 'Найди\u0301 сло\u0301во' },
    { name: 'headline-medium', size: 28, line: 36, lang: 'en', text: 'Saved words' },
    { name: 'headline-small', size: 28, line: 36, lang: 'en', text: 'Delete your account?' },
    { name: 'title-large', size: 16, line: 24, lang: 'en', text: 'Appearance' },
    { name: 'title-medium', size: 16, line: 24, lang: 'en', text: 'All forms' },
    { name: 'title-small', size: 14, line: 20, lang: 'en', text: 'Meanings' },
    { name: 'body-large', size: 16, line: 24, lang: 'da', text: 'Hun er stærkere end mig.' },
    { name: 'body-medium', size: 14, line: 20, lang: 'en', text: 'She is stronger than me.' },
    { name: 'body-small', size: 14, line: 20, lang: 'en', text: '1–10 of 64' },
    { name: 'label-large', size: 14, line: 20, lang: 'en', text: 'Add a language' },
    { name: 'label-medium', size: 14, line: 20, lang: 'en', text: 'Normal' },
    { name: 'label-small', size: 14, line: 20, lang: 'en', text: '4 new' }
];

const rows = styles.map(({ name, size, line, lang, text }) => {
    return `
        <div class="typography__row">
            <span class="typography__name">${name}</span>
            <span class="typography__quiet">${size}/${line}</span>
            <span lang="${lang}" style="font: var(--mat-sys-${name})">${text}</span>
        </div>`;
});

const allStyles = {
    template: `
        <div class="typography typography__columns typography__columns--wide">
            <section class="typography--page">
                <h2 class="typography__title">Website</h2>
                ${rows.join('')}
            </section>
            <section class="typography--word-card">
                <h2 class="typography__title">Word card</h2>
                ${rows.join('')}
            </section>
        </div>`
};

export const AllStyles: StoryObj = {
    name: 'All 15 styles',
    render: () => allStyles
};

const schemes = ['light', 'dark'];

const weightPanels = schemes.map((scheme) => {
    return `
        <mat-card class="typography__panel typography__panel--${scheme} typography--page" appearance="filled">
            <mat-card-content>
                <div class="typography__weight">
                    <span style="font: var(--mat-sys-display-small); font-weight: 400">Look up a word</span>
                    <span class="typography__quiet">Regular 400</span>
                </div>
                <div class="typography__weight">
                    <span style="font: var(--mat-sys-display-small); font-weight: 500">Look up a word</span>
                    <span class="typography__quiet">Medium 500</span>
                </div>
                <div class="typography__weight">
                    <span style="font: var(--mat-sys-display-small)">Look up a word</span>
                    <span class="typography__name">Semibold 600, ours</span>
                </div>
            </mat-card-content>
        </mat-card>`;
});

const weights = { template: `<div class="typography typography__columns">${weightPanels.join('')}</div>` };

export const LiterataWeights: StoryObj = {
    name: 'Weights of Literata',
    render: () => weights
};
