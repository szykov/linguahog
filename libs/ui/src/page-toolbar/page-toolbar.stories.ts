import { MatButton, MatIconButton } from '@angular/material/button';
import { MatTooltip } from '@angular/material/tooltip';

import { LucideUser } from '@lucide/angular';
import type { Meta, StoryObj } from '@storybook/angular-vite';
import { moduleMetadata } from '@storybook/angular-vite';
import { expect, within } from 'storybook/test';

import { PageToolbarComponent } from './page-toolbar.component';

const imports = [LucideUser, MatButton, MatIconButton, MatTooltip, PageToolbarComponent];

// From edge to edge, as on a page.
const parameters = { layout: 'fullscreen' };

const meta: Meta<PageToolbarComponent> = {
    title: 'Components/Page toolbar',
    component: PageToolbarComponent,
    decorators: [moduleMetadata({ imports })],
    parameters
};

export default meta;

type Story = StoryObj<PageToolbarComponent>;

const toolbar = {
    template: `
        <lh-page-toolbar label="Pages">
            <a matButton aria-current="page" href="#saved-words">Saved words</a>
            <a matButton href="#settings">Settings</a>
            <button matIconButton matTooltip="Account" aria-label="Account" type="button"><svg lucideUser></svg></button>
        </lh-page-toolbar>`
};

/** One row. Only the links are in the `nav`. */
export const Default: Story = {
    render: () => toolbar,
    play: async ({ canvas }) => {
        const pages = within(canvas.getByRole('navigation', { name: 'Pages' }));
        const logo = canvas.getByRole('img', { name: 'LinguaHog' }).getBoundingClientRect();
        const account = canvas.getByRole('button', { name: 'Account' }).getBoundingClientRect();

        await expect(pages.getAllByRole('link')).toHaveLength(2);
        await expect(pages.queryByRole('button')).toBeNull();
        await expect(logo.height).toBe(34);
        await expect(account.top).toBeLessThan(logo.bottom);
    }
};

const viewport = { value: 'mobile1', isRotated: false };
const smallestWindow = { viewport };

/** In a window of 320 px: two rows, and everything in view. */
export const Narrow: Story = {
    render: () => toolbar,
    globals: smallestWindow,
    play: async ({ canvas, canvasElement }) => {
        const logo = canvas.getByRole('img', { name: 'LinguaHog' }).getBoundingClientRect();
        const account = canvas.getByRole('button', { name: 'Account' }).getBoundingClientRect();
        const pages = canvas.getAllByRole('link').map((link) => link.getBoundingClientRect());
        const controls = [account, ...pages];
        const rightEdges = controls.map(({ right }) => right);
        const toolbarBottom = canvasElement.getBoundingClientRect().bottom;

        await expect(window.innerWidth).toBe(320);
        await expect(logo.height).toBe(32);
        await expect(logo.right).toBeLessThan(account.left);
        await expect(Math.max(...rightEdges)).toBeLessThanOrEqual(320);
        // Side by side, in the row below.
        await expect(new Set(pages.map(({ top }) => top)).size).toBe(1);
        await expect(pages[0]?.top).toBeGreaterThanOrEqual(account.bottom);
        // The toolbar grows with its rows, so what comes below it doesn't cover the pages.
        await expect(toolbarBottom).toBeGreaterThanOrEqual(pages[0]?.bottom ?? Infinity);
    }
};
