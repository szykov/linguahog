import { MatCardModule } from '@angular/material/card';

import type { Meta, StoryObj } from '@storybook/angular-vite';
import { moduleMetadata } from '@storybook/angular-vite';

import { tokensIn } from '../tokens';
import './shadows.scss';

const meta: Meta = { title: 'Foundations/Shadows', decorators: [moduleMetadata({ imports: [MatCardModule] })] };

export default meta;

const cards = tokensIn('shadow-').map(([name, value]) => {
    return `
        <mat-card appearance="outlined">
            <mat-card-header>
                <mat-card-title>$shadow-${name}</mat-card-title>
                <mat-card-subtitle>${value}</mat-card-subtitle>
            </mat-card-header>
            <mat-card-content>
                <div class="shadows__sample" style="box-shadow: ${value}"></div>
            </mat-card-content>
        </mat-card>`;
});
const story = { template: `<div class="shadows">${cards.join('')}</div>` };

export const Shadows: StoryObj = { render: () => story };
