import { MatCardModule } from '@angular/material/card';

import type { Meta, StoryObj } from '@storybook/angular-vite';
import { moduleMetadata } from '@storybook/angular-vite';

import { tokensIn } from '../tokens';
import './corners.scss';

const meta: Meta = { title: 'Foundations/Corners', decorators: [moduleMetadata({ imports: [MatCardModule] })] };

export default meta;

const cards = tokensIn('corner-').map(([name, value]) => {
    return `
        <mat-card appearance="outlined">
            <mat-card-header>
                <mat-card-title>$corner-${name}</mat-card-title>
                <mat-card-subtitle>${value}</mat-card-subtitle>
            </mat-card-header>
            <mat-card-content>
                <div class="corners__sample" style="border-radius: ${value}"></div>
            </mat-card-content>
        </mat-card>`;
});
const story = { template: `<div class="corners">${cards.join('')}</div>` };

export const Corners: StoryObj = { render: () => story };
