import { MatRadioButton, MatRadioGroup } from '@angular/material/radio';

import type { Meta, StoryObj } from '@storybook/angular-vite';
import { moduleMetadata } from '@storybook/angular-vite';

const imports = [MatRadioButton, MatRadioGroup];

const meta: Meta<MatRadioGroup> = {
    title: 'Material/Radio button',
    component: MatRadioGroup,
    decorators: [moduleMetadata({ imports })]
};

export default meta;

type Story = StoryObj<MatRadioGroup>;

const radioButton = {
    template: `
        <mat-radio-group aria-label="Appearance" value="light">
            <mat-radio-button value="light">Light</mat-radio-button>
            <mat-radio-button value="dark">Dark</mat-radio-button>
            <mat-radio-button value="computer">Like my computer</mat-radio-button>
        </mat-radio-group>`
};

export const Default: Story = { render: () => radioButton };

const disabled = {
    template: `
        <mat-radio-group aria-label="Appearance" value="light" disabled>
            <mat-radio-button value="light">Light</mat-radio-button>
            <mat-radio-button value="dark">Dark</mat-radio-button>
            <mat-radio-button value="computer">Like my computer</mat-radio-button>
        </mat-radio-group>`
};

export const Disabled: Story = { render: () => disabled };
