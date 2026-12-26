import { MatCardModule } from '@angular/material/card';

import type { Meta, StoryObj } from '@storybook/angular-vite';
import { moduleMetadata } from '@storybook/angular-vite';

import { tokensIn } from '../tokens';
import './motion.scss';

const meta: Meta = { title: 'Foundations/Motion', decorators: [moduleMetadata({ imports: [MatCardModule] })] };

export default meta;

const cards = tokensIn('motion-').map(([name, value]) => {
    return `
        <mat-card appearance="outlined">
            <mat-card-header>
                <mat-card-title>$motion-${name}</mat-card-title>
                <mat-card-subtitle>${value}</mat-card-subtitle>
            </mat-card-header>
            <mat-card-content>
                <div class="motion__sample" style="transition-duration: ${value}"></div>
            </mat-card-content>
        </mat-card>`;
});
const story = { template: `<div class="motion">${cards.join('')}</div>` };

export const Motion: StoryObj = { render: () => story };
