import { MatCard, MatCardContent } from '@angular/material/card';

import type { Meta, StoryObj } from '@storybook/angular-vite';
import { moduleMetadata } from '@storybook/angular-vite';

const imports = [MatCard, MatCardContent];

const meta: Meta<MatCard> = {
    title: 'Material/Card',
    component: MatCard,
    decorators: [moduleMetadata({ imports })]
};

export default meta;

type Story = StoryObj<MatCard>;

const elevated = {
    template: `
        <div style="padding: 24px; background: var(--mat-sys-surface)">
            <mat-card>
                <mat-card-content>Hun er stærkere end mig.</mat-card-content>
            </mat-card>
        </div>`
};

export const Elevated: Story = { render: () => elevated };

const outlined = {
    template: `
        <mat-card appearance="outlined">
            <mat-card-content>Hun er stærkere end mig.</mat-card-content>
        </mat-card>`
};

export const Outlined: Story = { render: () => outlined };

const filled = {
    template: `
        <mat-card appearance="filled">
            <mat-card-content>Hun er stærkere end mig.</mat-card-content>
        </mat-card>`
};

export const Filled: Story = { render: () => filled };

const window = {
    template: `
        <mat-card class="lh-card--window">
            <mat-card-content>
                <h2 class="lh-text--headline-medium" style="margin-bottom: 16px">stærk</h2>
                <mat-card>
                    <mat-card-content>Hun er stærkere end mig.</mat-card-content>
                </mat-card>
            </mat-card-content>
        </mat-card>`
};

export const Window: Story = { render: () => window };
