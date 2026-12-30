import { MatDivider } from '@angular/material/divider';
import {
    MatList,
    MatListItem,
    MatListItemIcon,
    MatListItemLine,
    MatListItemMeta,
    MatListItemTitle,
    MatNavList
} from '@angular/material/list';

import { LucideChevronRight, LucideGlobe, LucideSun } from '@lucide/angular';
import type { Meta, StoryObj } from '@storybook/angular-vite';
import { moduleMetadata } from '@storybook/angular-vite';

const rowParts = [MatListItem, MatListItemIcon, MatListItemLine, MatListItemMeta, MatListItemTitle];
const imports = [...rowParts, MatDivider, MatList, MatNavList, LucideChevronRight, LucideGlobe, LucideSun];

const meta: Meta<MatNavList> = {
    title: 'Material/List',
    component: MatNavList,
    decorators: [moduleMetadata({ imports })]
};

export default meta;

type Story = StoryObj<MatNavList>;

const oneLine = {
    template: `
        <mat-nav-list aria-label="Settings">
            <a mat-list-item href="#languages">
                <span matListItemIcon><svg lucideGlobe></svg></span>
                <span matListItemTitle>Languages</span>
                <span matListItemMeta><svg lucideChevronRight size="20"></svg></span>
            </a>
            <a mat-list-item href="#appearance">
                <span matListItemIcon><svg lucideSun></svg></span>
                <span matListItemTitle>Appearance</span>
                <span matListItemMeta><svg lucideChevronRight size="20"></svg></span>
            </a>
        </mat-nav-list>`
};

export const OneLine: Story = { render: () => oneLine };

const twoLines = {
    template: `
        <mat-nav-list aria-label="Settings with their values">
            <a mat-list-item href="#languages">
                <span matListItemIcon><svg lucideGlobe></svg></span>
                <span matListItemTitle>Languages</span>
                <span matListItemLine>Danish, German, Russian</span>
                <span matListItemMeta><svg lucideChevronRight size="20"></svg></span>
            </a>
            <mat-divider />
            <a mat-list-item href="#appearance">
                <span matListItemIcon><svg lucideSun></svg></span>
                <span matListItemTitle>Appearance</span>
                <span matListItemLine>Like my computer</span>
                <span matListItemMeta><svg lucideChevronRight size="20"></svg></span>
            </a>
        </mat-nav-list>`
};

export const TwoLines: Story = { render: () => twoLines };

const selected = {
    template: `
        <mat-nav-list aria-label="Settings, with one open">
            <a mat-list-item href="#languages" [activated]="true">
                <span matListItemIcon><svg lucideGlobe></svg></span>
                <span matListItemTitle>Languages</span>
                <span matListItemLine>Danish, German, Russian</span>
                <span matListItemMeta><svg lucideChevronRight size="20"></svg></span>
            </a>
            <a mat-list-item href="#appearance">
                <span matListItemIcon><svg lucideSun></svg></span>
                <span matListItemTitle>Appearance</span>
                <span matListItemLine>Like my computer</span>
                <span matListItemMeta><svg lucideChevronRight size="20"></svg></span>
            </a>
        </mat-nav-list>`
};

export const Selected: Story = { render: () => selected };

const disabled = {
    template: `
        <mat-nav-list aria-label="Settings that are off">
            <a mat-list-item role="link" [disabled]="true">
                <span matListItemIcon><svg lucideGlobe></svg></span>
                <span matListItemTitle>Languages</span>
                <span matListItemLine>Danish, German, Russian</span>
                <span matListItemMeta><svg lucideChevronRight size="20"></svg></span>
            </a>
        </mat-nav-list>`
};

export const Disabled: Story = { render: () => disabled };

const withoutLinks = {
    template: `
        <mat-list aria-label="Languages" role="list">
            <mat-list-item role="listitem">
                <span matListItemTitle>Danish</span>
                <span matListItemLine>12 saved words</span>
            </mat-list-item>
            <mat-divider aria-hidden="true" />
            <mat-list-item role="listitem">
                <span matListItemTitle>German</span>
                <span matListItemLine>3 saved words</span>
            </mat-list-item>
        </mat-list>`
};

export const WithoutLinks: Story = { render: () => withoutLinks };
