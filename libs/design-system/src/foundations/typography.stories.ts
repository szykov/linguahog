import type { Meta, StoryObj } from '@storybook/angular-vite';
import { expect } from 'storybook/test';

import { TypeScaleComponent, typeStyles } from './type-scale.component';

const looks = (element: Element): Record<string, string> => {
    const { fontFamily, fontSize, fontWeight, letterSpacing, lineHeight } = getComputedStyle(element);

    const result: Record<string, string> = { fontFamily, fontSize, fontWeight, letterSpacing, lineHeight };

    return result;
};

/** Compares each style with the board: once from its short token, once from the separate ones that components read. */
const matchesBoard = async (canvasElement: HTMLElement, mode: 'page' | 'word-card', scale = 1): Promise<void> => {
    for (const { name, size, line, weight, brand } of typeStyles) {
        const sample = canvasElement.querySelector<HTMLElement>(`[data-style="${name}"]`);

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

const pageArgs = { mode: 'page' as const };
const wordCardArgs = { mode: 'word-card' as const };

const meta: Meta<TypeScaleComponent> = { title: 'Foundations/Typography', component: TypeScaleComponent };

export default meta;

/** Literata for the big titles, the computer's font for the rest. Sizes in rem, so they follow the reader's setting. */
export const Page: StoryObj<TypeScaleComponent> = {
    args: pageArgs,
    play: async ({ canvasElement }) => {
        await matchesBoard(canvasElement, 'page');
        await withLargeRoot(async () => matchesBoard(canvasElement, 'page', 2));

        // Latin and Cyrillic, the stress mark included, come from our own files.
        for (const text of ['Slå et ord op', 'Schlag ein Wort nach', 'Найди\u0301 сло\u0301во']) {
            const faces = await document.fonts.load('600 32px Literata', text);

            await expect(faces.length, text).toBeGreaterThan(0);
        }

        const files = performance.getEntriesByType('resource').filter(({ name }) => name.includes('literata'));

        await expect(files.length).toBeGreaterThan(0);

        for (const { name } of performance.getEntriesByType('resource')) {
            await expect(new URL(name).origin).toBe(location.origin);
        }
    }
};

/** The computer's font everywhere. Sizes in px, so they stay the same on every website. */
export const WordCard: StoryObj<TypeScaleComponent> = {
    args: wordCardArgs,
    play: async ({ canvasElement }) => {
        await matchesBoard(canvasElement, 'word-card');
        await withLargeRoot(async () => matchesBoard(canvasElement, 'word-card'));
    }
};
