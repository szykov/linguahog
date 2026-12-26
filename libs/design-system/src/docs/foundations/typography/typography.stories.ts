import { MatCardModule } from '@angular/material/card';

import type { Meta, StoryObj } from '@storybook/angular-vite';
import { moduleMetadata } from '@storybook/angular-vite';
import { expect } from 'storybook/test';

import { matchesStyles, withLargeRoot } from './matches-styles';
import { styles } from './type-styles';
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

const rows = styles.map(({ name, size, line, lang, text }) => {
    return `
        <div class="typography__row">
            <span class="typography__name">${name}</span>
            <span class="typography__quiet">${size}/${line}</span>
            <span data-style="${name}" lang="${lang}" style="font: var(--mat-sys-${name})">${text}</span>
        </div>`;
});

const allStyles = {
    template: `
        <div class="typography typography__columns typography__columns--wide">
            <section class="typography--page" data-mode="page">
                <h2 class="typography__title">Website</h2>
                ${rows.join('')}
            </section>
            <section class="typography--word-card" data-mode="word-card">
                <h2 class="typography__title">Word card</h2>
                ${rows.join('')}
            </section>
        </div>`
};

export const AllStyles: StoryObj = {
    name: 'All 15 styles',
    render: () => allStyles,
    play: async ({ canvasElement }) => {
        await matchesStyles(canvasElement, 'page');
        await matchesStyles(canvasElement, 'word-card');

        // rem follows the reader's setting on our pages. px keeps the word card the same on every website.
        await withLargeRoot(async () => {
            await matchesStyles(canvasElement, 'page', 2);
            await matchesStyles(canvasElement, 'word-card');
        });

        // Latin and Cyrillic, the stress mark included, come from our own files.
        for (const text of ['Slå et ord op', 'Schlag ein Wort nach', 'Найди\u0301 сло\u0301во']) {
            const faces = await document.fonts.load('600 32px Literata', text);

            await expect(faces.length, text).toBeGreaterThan(0);
        }

        const urls = performance.getEntriesByType('resource').map(({ name }) => new URL(name));
        const foreign = urls.filter(({ origin }) => origin !== location.origin);

        await expect(urls.some(({ pathname }) => pathname.includes('literata'))).toBe(true);
        await expect(foreign).toEqual([]);
    }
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
    render: () => weights,
    play: async () => {
        // Without its own file, a weight would be drawn as another one.
        for (const weight of ['400', '500', '600']) {
            const faces = await document.fonts.load(`${weight} 36px Literata`, 'Look up a word');

            await expect(faces.map((face) => face.weight)).toEqual([weight]);
        }
    }
};
