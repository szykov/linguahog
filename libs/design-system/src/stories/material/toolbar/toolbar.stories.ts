import { MatButton, MatIconButton } from '@angular/material/button';
import { MatToolbar } from '@angular/material/toolbar';

import { LucideUser } from '@lucide/angular';
import type { Meta, StoryObj } from '@storybook/angular-vite';
import { moduleMetadata } from '@storybook/angular-vite';

const imports = [LucideUser, MatButton, MatIconButton, MatToolbar];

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
        <mat-toolbar class="lh-toolbar">
            <span>LinguaHog</span>
            <nav aria-label="Pages">
                <a matButton aria-current="page" href="#saved-words">Saved words</a>
                <a matButton href="#settings">Settings</a>
            </nav>
            <button matIconButton type="button" aria-label="Account"><svg lucideUser></svg></button>
        </mat-toolbar>`
};

export const Default: Story = { render: () => toolbar };

const viewport = { value: 'mobile1', isRotated: false };
const smallestWindow = { viewport };

/** In a window of 320 px. Under 600 px, the pages have a row of their own. */
export const Narrow: Story = { render: () => toolbar, globals: smallestWindow };
