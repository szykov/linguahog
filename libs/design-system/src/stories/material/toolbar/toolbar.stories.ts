import { MatButton } from '@angular/material/button';
import { MatToolbar } from '@angular/material/toolbar';

import type { Meta, StoryObj } from '@storybook/angular-vite';
import { moduleMetadata } from '@storybook/angular-vite';

const imports = [MatButton, MatToolbar];

// From edge to edge, as on a page.
const parameters = { layout: 'fullscreen' };

const meta: Meta<MatToolbar> = {
    title: 'Material/Toolbar',
    component: MatToolbar,
    decorators: [moduleMetadata({ imports })],
    parameters
};

export default meta;

type Story = StoryObj<MatToolbar>;

const toolbar = {
    template: `
        <mat-toolbar>
            <span>LinguaHog</span>
            <nav aria-label="Pages">
                <a matButton aria-current="page" href="#saved-words">Saved words</a>
                <a matButton href="#settings">Settings</a>
            </nav>
        </mat-toolbar>`
};

export const Default: Story = { render: () => toolbar };

const viewport = { value: 'mobile1', isRotated: false };
const narrowWindow = { viewport };

const twoRows = {
    template: `
        <mat-toolbar class="lh-toolbar--two-rows" style="flex-wrap: wrap; gap: 8px; padding-block: 8px">
            <span>LinguaHog</span>
            <nav aria-label="Pages" style="flex-basis: 100%">
                <a matButton aria-current="page" href="#saved-words">Saved words</a>
                <a matButton href="#settings">Settings</a>
            </nav>
        </mat-toolbar>`
};

export const TwoRows: Story = { render: () => twoRows, globals: narrowWindow };
