import { MatCard } from '@angular/material/card';
import { MatDivider } from '@angular/material/divider';
import { MatAccordion, MatExpansionPanel, MatExpansionPanelHeader, MatExpansionPanelTitle } from '@angular/material/expansion';

import type { Meta, StoryObj } from '@storybook/angular-vite';
import { moduleMetadata } from '@storybook/angular-vite';

const imports = [MatAccordion, MatCard, MatDivider, MatExpansionPanel, MatExpansionPanelHeader, MatExpansionPanelTitle];

const meta: Meta<MatExpansionPanel> = {
    title: 'Material/Expansion panel',
    component: MatExpansionPanel,
    decorators: [moduleMetadata({ imports })]
};

export default meta;

type Story = StoryObj<MatExpansionPanel>;

const panels = {
    template: `
        <mat-accordion displayMode="flat">
            <mat-expansion-panel expanded>
                <mat-expansion-panel-header class="lh-expansion-header">
                    <mat-panel-title>Comparing</mat-panel-title>
                </mat-expansion-panel-header>
                <div class="lh-expansion-content" lang="da">stærkere, stærkest</div>
            </mat-expansion-panel>
            <mat-expansion-panel>
                <mat-expansion-panel-header class="lh-expansion-header">
                    <mat-panel-title>With en, et and plural</mat-panel-title>
                </mat-expansion-panel-header>
                <div class="lh-expansion-content" lang="da">stærk, stærkt, stærke</div>
            </mat-expansion-panel>
        </mat-accordion>`
};

export const Default: Story = { render: () => panels };

const disabled = {
    template: `
        <mat-expansion-panel disabled>
            <mat-expansion-panel-header class="lh-expansion-header">
                <mat-panel-title>Comparing</mat-panel-title>
            </mat-expansion-panel-header>
            <div class="lh-expansion-content" lang="da">stærkere, stærkest</div>
        </mat-expansion-panel>`
};

export const Disabled: Story = { render: () => disabled };

const onWordCard = {
    template: `
        <div style="max-width: 408px; padding: 16px; background: var(--mat-sys-surface)">
            <mat-card>
                <p style="margin: 0; padding: 12px 16px">The ending <b>-e</b> goes with plural nouns.</p>
                <mat-divider />
                <mat-expansion-panel>
                    <mat-expansion-panel-header class="lh-expansion-header">
                        <mat-panel-title>All forms</mat-panel-title>
                    </mat-expansion-panel-header>
                    <div class="lh-expansion-content" lang="da">stærk, stærkt, stærke</div>
                </mat-expansion-panel>
            </mat-card>
        </div>`
};
const plainTheme = { theme: 'plain' };

/** Always the plain theme, so it doesn't follow the toolbar. */
export const OnWordCard: Story = { globals: plainTheme, render: () => onWordCard };
