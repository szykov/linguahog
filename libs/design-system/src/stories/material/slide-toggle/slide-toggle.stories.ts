import { MatSlideToggle } from '@angular/material/slide-toggle';

import type { Meta, StoryObj } from '@storybook/angular-vite';
import { moduleMetadata } from '@storybook/angular-vite';

const imports = [MatSlideToggle];

const meta: Meta<MatSlideToggle> = {
    title: 'Material/Slide toggle',
    component: MatSlideToggle,
    decorators: [moduleMetadata({ imports })]
};

export default meta;

type Story = StoryObj<MatSlideToggle>;

const slideToggle = {
    template: `
        <div style="display: grid; justify-items: start; gap: 16px">
            <mat-slide-toggle checked hideIcon>Underline my saved words</mat-slide-toggle>
            <mat-slide-toggle hideIcon>Open on double-click</mat-slide-toggle>
        </div>`
};

export const Default: Story = { render: () => slideToggle };

const disabled = {
    template: `
        <div style="display: grid; justify-items: start; gap: 16px">
            <mat-slide-toggle checked disabled hideIcon>Underline my saved words</mat-slide-toggle>
            <mat-slide-toggle disabled hideIcon>Open on double-click</mat-slide-toggle>
        </div>`
};

export const Disabled: Story = { render: () => disabled };
