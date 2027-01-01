import { MatButton, MatIconButton } from '@angular/material/button';
import { MatToolbar } from '@angular/material/toolbar';

import { LucideUser } from '@lucide/angular';
import type { Meta, StoryObj } from '@storybook/angular-vite';
import { moduleMetadata } from '@storybook/angular-vite';
import { expect } from 'storybook/test';

import { LogoComponent } from './logo.component';

const imports = [LogoComponent, LucideUser, MatButton, MatIconButton, MatToolbar];

const meta: Meta<LogoComponent> = {
    title: 'Components/Logo',
    component: LogoComponent,
    decorators: [moduleMetadata({ imports })]
};

export default meta;

type Story = StoryObj<LogoComponent>;

const expectHeight = (height: number): NonNullable<Story['play']> => {
    return async ({ canvas }) => {
        await expect(canvas.getByRole('img', { name: 'LinguaHog' }).getBoundingClientRect().height).toBe(height);
    };
};

const large = { template: `<lh-logo size="large" />` };

export const Large: Story = { render: () => large, play: expectHeight(34) };

const small = { template: `<lh-logo size="small" />` };

export const Small: Story = { render: () => small, play: expectHeight(20) };

// From edge to edge, as on a page.
const fullWidth = { layout: 'fullscreen' };

const inToolbar = {
    template: `
        <mat-toolbar class="lh-toolbar">
            <lh-logo size="large" />
            <nav aria-label="Pages">
                <a matButton aria-current="page" href="#saved-words">Saved words</a>
                <a matButton href="#settings">Settings</a>
            </nav>
            <button matIconButton type="button" aria-label="Account"><svg lucideUser></svg></button>
        </mat-toolbar>`
};

export const InToolbar: Story = { render: () => inToolbar, parameters: fullWidth, play: expectHeight(34) };

const viewport = { value: 'mobile1', isRotated: false };
const smallestWindow = { viewport };

/** In a window of 320 px: two rows, and everything in view. */
export const InToolbarNarrow: Story = {
    render: () => inToolbar,
    parameters: fullWidth,
    globals: smallestWindow,
    play: async (context) => {
        const { canvas } = context;
        const logo = canvas.getByRole('img', { name: 'LinguaHog' }).getBoundingClientRect();
        const account = canvas.getByRole('button', { name: 'Account' }).getBoundingClientRect();
        const pages = canvas.getAllByRole('link').map((link) => link.getBoundingClientRect());
        const controls = [account, ...pages];
        const rightEdges = controls.map(({ right }) => right);

        await expectHeight(32)(context);
        await expect(window.innerWidth).toBe(320);
        await expect(logo.right).toBeLessThan(account.left);
        await expect(Math.max(...rightEdges)).toBeLessThanOrEqual(320);
        // Side by side, in the row below.
        await expect(new Set(pages.map(({ top }) => top)).size).toBe(1);
        await expect(pages[0]?.top).toBeGreaterThanOrEqual(account.bottom);
    }
};
