import { Component } from '@angular/core';
import { MatButton, MatIconButton } from '@angular/material/button';
import { MatCard } from '@angular/material/card';

import { LucideVolume2 } from '@lucide/angular';
import type { Meta, StoryObj } from '@storybook/angular-vite';
import { expect, within } from 'storybook/test';

import { mountInShadowRoot, mountWordCard } from '../mount-word-card/mount-word-card';
import { WordCardComponent } from './word-card.component';

/** Every Material component the card may use, with the styles of the card. Add each new one here. */
@Component({
    selector: 'lh-all-parts',
    imports: [LucideVolume2, MatButton, MatCard, MatIconButton],
    template: `
        <mat-card class="lh-card--window">
            <button matButton="text" type="button">Text</button>
            <button matButton="outlined" type="button">Outlined</button>
            <button matButton="filled" type="button">Filled</button>
            <button matButton="tonal" type="button">Tonal</button>
            <button matButton="elevated" type="button">Elevated</button>
            <button disabled matButton="filled" type="button">Disabled</button>
            <button aria-label="Play" matIconButton type="button"><svg lucideVolume2></svg></button>
        </mat-card>
    `,
    styleUrl: './word-card.component.scss'
})
class AllPartsComponent {}

const args = { word: 'jakker' };

const meta: Meta<WordCardComponent> = { component: WordCardComponent, args };

export default meta;

const addHost = (canvasElement: HTMLElement): HTMLElement => {
    const host = document.createElement('div');

    canvasElement.append(host);

    return host;
};

const headingOf = (host: HTMLElement): HTMLElement => within(host.shadowRoot?.firstElementChild as HTMLElement).getByRole('heading');

const mountAllParts = async (canvasElement: HTMLElement): Promise<HTMLElement> => {
    const host = addHost(canvasElement);

    await mountInShadowRoot(host, AllPartsComponent);

    return host;
};

const elementsOf = ({ shadowRoot }: HTMLElement): Element[] => Array.from(shadowRoot?.querySelectorAll('*:not(style)') ?? []);

/** The styles of one element, such as `3 BUTTON::before color: red`. */
const stylesOf = (element: Element, index: number, pseudo: string): string[] => {
    const style = getComputedStyle(element, pseudo);
    // Chrome lists the variables of the page here too. They do nothing unless a style reads them.
    const names = Array.from(style).filter((name) => !name.startsWith('--'));

    return names.map((name) => `${index} ${element.tagName}${pseudo} ${name}: ${style.getPropertyValue(name)}`);
};

const pseudos = ['', '::before', '::after'];

const computedStyles = (host: HTMLElement): string[] =>
    elementsOf(host).flatMap((element, index) => pseudos.flatMap((pseudo) => stylesOf(element, index, pseudo)));

/** Every variable that the styles in the shadow root read. */
const variablesOf = ({ shadowRoot }: HTMLElement): string[] => {
    const css = Array.from(shadowRoot?.querySelectorAll('style') ?? [], ({ textContent }) => textContent).join('');
    const names = new Set(css.match(/(?<=var\(\s*)--[\w-]+/g));

    return Array.from(names);
};

export const Default: StoryObj<WordCardComponent> = {};

export const ClosesOnEscape: StoryObj<WordCardComponent> = {
    play: async ({ canvasElement, userEvent }) => {
        const host = addHost(canvasElement);

        await mountWordCard(host, 'jakker');
        await userEvent.keyboard('a');
        await expect(host.isConnected).toBe(true);
        await userEvent.keyboard('{Escape}');
        await expect(host.isConnected).toBe(false);
    }
};

export const ClosesOnClickOutside: StoryObj<WordCardComponent> = {
    play: async ({ canvasElement }) => {
        const host = addHost(canvasElement);
        const stopEvent = (event: Event): void => event.stopPropagation();

        await mountWordCard(host, 'jakker');
        headingOf(host).click();
        await expect(host.isConnected).toBe(true);

        // Some pages keep clicks to themselves.
        document.body.addEventListener('click', stopEvent, { capture: true, once: true });
        canvasElement.click();
        await expect(host.isConnected).toBe(false);
    }
};

/** Selecting text can start in the card and end outside it. */
export const StaysOpenWhileSelecting: StoryObj<WordCardComponent> = {
    play: async ({ canvasElement, userEvent }) => {
        const host = addHost(canvasElement);
        const pressCard = (): boolean => headingOf(host).dispatchEvent(new PointerEvent('pointerdown', { composed: true }));

        await mountWordCard(host, 'jakker');
        pressCard();
        canvasElement.click();
        await expect(host.isConnected).toBe(true);

        // A right click sends no click. The next one can come from the keyboard, on a link of the page.
        pressCard();
        await userEvent.keyboard('{Enter}');
        canvasElement.click();
        await expect(host.isConnected).toBe(false);
    }
};

/** The text of the page's own styles. Angular CDK adds an empty one, which is harmless. */
const pageStyles = (): string[] =>
    Array.from(document.head.querySelectorAll('style'), ({ textContent }) => textContent).filter((css) => css !== '');

/** On a real page the card must keep its styles to itself. */
export const LeavesPageStylesAlone: StoryObj<WordCardComponent> = {
    play: async ({ canvasElement }) => {
        const pageStyle = document.createElement('style');

        // A server-rendered Angular site marks its own styles like this.
        pageStyle.setAttribute('ng-app-id', 'ng');
        pageStyle.textContent = '.page { color: red }';
        document.head.append(pageStyle);

        const before = pageStyles();
        const allParts = await mountAllParts(canvasElement);
        const host = addHost(canvasElement);

        await mountWordCard(host, 'jakker');

        await expect(allParts.shadowRoot?.querySelectorAll('style').length).toBeGreaterThan(0);
        await expect(host.shadowRoot?.querySelectorAll('style').length).toBeGreaterThan(0);
        await expect(pageStyles()).toEqual(before);

        host.dispatchEvent(new Event('close'));
        await expect(host.isConnected).toBe(false);
        await expect(pageStyle.isConnected).toBe(true);

        allParts.dispatchEvent(new Event('close'));
        pageStyle.remove();
    }
};

/** The host is an element of the page, so the page can style it and set the direction of its text. */
export const IgnoresPageStyles: StoryObj<WordCardComponent> = {
    play: async ({ canvasElement }) => {
        const host = addHost(canvasElement);

        // Nothing a page can write is stronger than this.
        host.style.cssText = 'position: static !important; border: 9px solid !important; direction: rtl !important';
        await mountWordCard(host, 'jakker');
        await expect(host).toHaveStyle({ position: 'fixed', borderTopWidth: '0px' });
        await expect(getComputedStyle(headingOf(host)).direction).toBe('ltr');

        host.dispatchEvent(new Event('close'));
    }
};

/** Variables pass into a shadow root, so a page that uses Angular Material could restyle the card. */
export const IgnoresPageVariables: StoryObj<WordCardComponent> = {
    play: async ({ canvasElement }) => {
        const host = await mountAllParts(canvasElement);
        const before = new Set(computedStyles(host));
        const variables = variablesOf(host);
        // The names a page uses: without the prefix of the card.
        const pageVariables = variables.map((name) => name.replace('--linguahog_', '--'));
        const { style } = document.documentElement;

        // The list has the variables of single components.
        await expect(pageVariables).toEqual(
            expect.arrayContaining([
                '--mat-button-filled-container-color',
                '--mat-icon-button-container-shape',
                '--mat-icon-button-icon-color',
                '--mat-icon-button-state-layer-size'
            ])
        );

        // One value for colours and one for sizes. Where the kind is wrong, the browser drops the style, which shows too.
        for (const value of ['red', '77px']) {
            pageVariables.forEach((name) => style.setProperty(name, value));

            const changed = computedStyles(host).filter((line) => !before.has(line));
            // Also finds what shows only on hover, focus or press.
            const reached = variables.filter((name) =>
                elementsOf(host).some((element) => getComputedStyle(element).getPropertyValue(name) === value)
            );

            await expect(changed).toEqual([]);
            await expect(reached).toEqual([]);
        }

        pageVariables.forEach((name) => style.removeProperty(name));
        host.dispatchEvent(new Event('close'));
    }
};
