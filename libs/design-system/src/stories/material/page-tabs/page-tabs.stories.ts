import { MatTabLink, MatTabNav, MatTabNavPanel } from '@angular/material/tabs';

import type { Meta, StoryObj } from '@storybook/angular-vite';
import { moduleMetadata } from '@storybook/angular-vite';

const imports = [MatTabLink, MatTabNav, MatTabNavPanel];

const meta: Meta<MatTabNav> = {
    title: 'Material/Page tabs',
    component: MatTabNav,
    decorators: [moduleMetadata({ imports })]
};

export default meta;

type Story = StoryObj<MatTabNav>;

const pageTabs = {
    template: `
        <nav mat-tab-nav-bar aria-label="About LinguaHog" [tabPanel]="page">
            <a mat-tab-link href="#sources" [active]="true">Sources</a>
            <a mat-tab-link href="#privacy">Privacy</a>
            <a mat-tab-link href="#source-code">Source code</a>
        </nav>
        <mat-tab-nav-panel #page>
            <p>Where the words come from.</p>
        </mat-tab-nav-panel>`
};

export const Default: Story = { render: () => pageTabs };
