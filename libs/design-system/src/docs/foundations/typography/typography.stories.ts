import { MatCardModule } from '@angular/material/card';

import type { Meta, StoryObj } from '@storybook/angular-vite';
import { moduleMetadata } from '@storybook/angular-vite';
import { expect } from 'storybook/test';

import { styles } from './type-styles';
import './typography.scss';

const meta: Meta = { title: 'Foundations/Typography', decorators: [moduleMetadata({ imports: [MatCardModule] })] };

export default meta;

const looks = (element: Element): Record<string, string> => {
    const { fontFamily, fontSize, fontWeight, letterSpacing, lineHeight } = getComputedStyle(element);

    const result: Record<string, string> = { fontFamily, fontSize, fontWeight, letterSpacing, lineHeight };

    return result;
};

/** Compares each style with the list: once from its short token, once from the separate ones that components read. */
const matchesStyles = async (canvasElement: HTMLElement, mode: 'page' | 'word-card', scale = 1): Promise<void> => {
    for (const { name, size, line, weight, brand } of styles) {
        const sample = canvasElement.querySelector<HTMLElement>(`[data-mode="${mode}"] [data-style="${name}"]`);

        if (!sample) throw new Error(`No sample for ${name}`);

        const plain = '"Segoe UI", system-ui, -apple-system, Roboto, sans-serif';
        const fontFamily = brand && mode === 'page' ? 'Literata, Georgia, serif' : plain;
        const expected = {
            fontFamily,
            fontSize: `${size * scale}px`,
            fontWeight: `${weight}`,
            letterSpacing: 'normal',
            lineHeight: `${line * scale}px`
        };
        const token = `--mat-sys-${name}`;
        const probe = document.createElement('span');

        probe.style.cssText = `
            font-family: var(${token}-font);
            font-size: var(${token}-size);
            font-weight: var(${token}-weight);
            letter-spacing: var(${token}-tracking);
            line-height: var(${token}-line-height);
        `;
        sample.after(probe);

        const fromShortToken = looks(sample);
        const fromSeparateTokens = looks(probe);

        probe.remove();

        await expect(fromShortToken, name).toEqual(expected);
        await expect(fromSeparateTokens, name).toEqual(expected);
    }
};

/** Doubles the page's root font size while `check` runs. */
const withLargeRoot = async (check: () => Promise<void>): Promise<void> => {
    const root = document.documentElement;

    root.style.fontSize = '32px';

    try {
        await check();
    } finally {
        root.style.removeProperty('font-size');
    }
};

const websiteAndWordCard = {
    template: `
        <div class="typography__columns">
            <mat-card class="typography--page">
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
            <mat-card class="typography--word-card">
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
            <span>${name}</span>
            <span>${size}/${line}</span>
            <span data-style="${name}" lang="${lang}" style="font: var(--mat-sys-${name})">${text}</span>
        </div>`;
});

const allStyles = {
    template: `
        <div class="typography__columns">
            <mat-card class="typography--page" data-mode="page">
                <mat-card-header><mat-card-title>Website</mat-card-title></mat-card-header>
                <mat-card-content>${rows.join('')}</mat-card-content>
            </mat-card>
            <mat-card class="typography--word-card" data-mode="word-card">
                <mat-card-header><mat-card-title>Word card</mat-card-title></mat-card-header>
                <mat-card-content>${rows.join('')}</mat-card-content>
            </mat-card>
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

const weights = {
    template: `
        <mat-card class="typography--page">
            <mat-card-content>
                <div style="font: var(--mat-sys-display-small); font-weight: 400">Look up a word</div>
                <p>Regular 400</p>
                <div style="font: var(--mat-sys-display-small); font-weight: 500">Look up a word</div>
                <p>Medium 500</p>
                <div style="font: var(--mat-sys-display-small)">Look up a word</div>
                <p><b>Semibold 600, ours</b></p>
            </mat-card-content>
        </mat-card>`
};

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
