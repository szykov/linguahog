import { MatButtonToggle, MatButtonToggleGroup } from '@angular/material/button-toggle';

import type { Meta, StoryObj } from '@storybook/angular-vite';
import { moduleMetadata } from '@storybook/angular-vite';

const imports = [MatButtonToggle, MatButtonToggleGroup];

const meta: Meta<MatButtonToggleGroup> = {
    title: 'Material/Button toggle',
    component: MatButtonToggleGroup,
    decorators: [moduleMetadata({ imports })]
};

export default meta;

type Story = StoryObj<MatButtonToggleGroup>;

const buttonToggle = {
    template: `
        <mat-button-toggle-group aria-label="Forms to show" value="both" hideSingleSelectionIndicator>
            <mat-button-toggle value="singular">Singular</mat-button-toggle>
            <mat-button-toggle value="plural">Plural</mat-button-toggle>
            <mat-button-toggle value="both">Both</mat-button-toggle>
        </mat-button-toggle-group>`
};

export const Default: Story = { render: () => buttonToggle };

const disabled = {
    template: `
        <mat-button-toggle-group aria-label="Forms to show" value="both" hideSingleSelectionIndicator disabled>
            <mat-button-toggle value="singular">Singular</mat-button-toggle>
            <mat-button-toggle value="plural">Plural</mat-button-toggle>
            <mat-button-toggle value="both">Both</mat-button-toggle>
        </mat-button-toggle-group>`
};

export const Disabled: Story = { render: () => disabled };
