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

const window = {
    template: `
        <mat-card class="lh-card--window">
            <mat-card-content>stærk</mat-card-content>
        </mat-card>`
};

export const Window: Story = { render: () => window };
