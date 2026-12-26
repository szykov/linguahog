import { expect } from 'storybook/test';

import { styles } from './type-styles';

const looks = (element: Element): Record<string, string> => {
    const { fontFamily, fontSize, fontWeight, letterSpacing, lineHeight } = getComputedStyle(element);

    const result: Record<string, string> = { fontFamily, fontSize, fontWeight, letterSpacing, lineHeight };

    return result;
};

/** Compares each style with the list: once from its short token, once from the separate ones that components read. */
export const matchesStyles = async (canvasElement: HTMLElement, mode: 'page' | 'word-card', scale = 1): Promise<void> => {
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
export const withLargeRoot = async (check: () => Promise<void>): Promise<void> => {
    const root = document.documentElement;

    root.style.fontSize = '32px';

    try {
        await check();
    } finally {
        root.style.removeProperty('font-size');
    }
};
