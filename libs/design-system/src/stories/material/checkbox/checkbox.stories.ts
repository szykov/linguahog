import { MatCheckbox } from '@angular/material/checkbox';

import type { Meta, StoryObj } from '@storybook/angular-vite';
import { moduleMetadata } from '@storybook/angular-vite';

const imports = [MatCheckbox];

const meta: Meta<MatCheckbox> = {
    title: 'Material/Checkbox',
    component: MatCheckbox,
    decorators: [moduleMetadata({ imports })]
};

export default meta;

type Story = StoryObj<MatCheckbox>;

const checkbox = {
    template: `
        <div role="group" aria-label="Languages">
            <mat-checkbox checked>Danish</mat-checkbox>
            <mat-checkbox>German</mat-checkbox>
        </div>`
};

export const Default: Story = { render: () => checkbox };

const indeterminate = { template: `<mat-checkbox indeterminate>All languages</mat-checkbox>` };

export const Indeterminate: Story = { render: () => indeterminate };

const disabled = {
    template: `
        <div role="group" aria-label="Languages">
            <mat-checkbox checked disabled>Finnish</mat-checkbox>
            <mat-checkbox disabled>French</mat-checkbox>
        </div>`
};

export const Disabled: Story = { render: () => disabled };
