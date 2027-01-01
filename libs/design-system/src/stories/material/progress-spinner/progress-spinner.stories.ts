import { MatButton } from '@angular/material/button';
import { MatProgressSpinner } from '@angular/material/progress-spinner';

import type { Meta, StoryObj } from '@storybook/angular-vite';
import { moduleMetadata } from '@storybook/angular-vite';

const imports = [MatButton, MatProgressSpinner];

const meta: Meta<MatProgressSpinner> = {
    title: 'Material/Progress spinner',
    component: MatProgressSpinner,
    decorators: [moduleMetadata({ imports })]
};

export default meta;

type Story = StoryObj<MatProgressSpinner>;

const spinner = {
    template: `
        <button matButton="outlined" type="button" disabled disabledInteractive>
            <mat-spinner matButtonIcon [attr.tabindex]="null" aria-hidden="true" diameter="20" strokeWidth="2.5" />Deleting
        </button>`
};

export const Default: Story = { render: () => spinner };
