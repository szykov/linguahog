import { MatCardModule } from '@angular/material/card';

import type { Meta, StoryObj } from '@storybook/angular-vite';
import { moduleMetadata } from '@storybook/angular-vite';

import { tokensIn } from '../tokens';
import './spacing.scss';

const meta: Meta = { title: 'Foundations/Spacing', decorators: [moduleMetadata({ imports: [MatCardModule] })] };

export default meta;

const cards = tokensIn('spacing-').map(([name, value]) => {
    return `
        <mat-card appearance="outlined">
            <mat-card-header>
                <mat-card-title>$spacing-${name}</mat-card-title>
                <mat-card-subtitle>${value}</mat-card-subtitle>
            </mat-card-header>
            <mat-card-content>
                <div class="spacing__sample" style="width: ${value}"></div>
            </mat-card-content>
        </mat-card>`;
});
const story = { template: `<div class="spacing">${cards.join('')}</div>` };

export const Spacing: StoryObj = { render: () => story };
