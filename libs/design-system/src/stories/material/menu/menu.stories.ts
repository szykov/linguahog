import { Directive, afterNextRender, inject } from '@angular/core';
import { MatIconButton } from '@angular/material/button';
import { MatDivider } from '@angular/material/divider';
import { MatMenu, MatMenuItem, MatMenuTrigger } from '@angular/material/menu';
import { MatTooltip } from '@angular/material/tooltip';

import { LucideEllipsisVertical, LucideSquareArrowUpRightExit, LucideTrash, LucideVolume2, LucideVolumeX } from '@lucide/angular';
import type { Meta, StoryObj } from '@storybook/angular-vite';
import { moduleMetadata } from '@storybook/angular-vite';

/** Opens the menu as soon as the story shows. */
@Directive({ selector: '[lhOpenAtOnce]' })
class OpenAtOnceDirective {
    public constructor() {
        const trigger = inject(MatMenuTrigger);

        afterNextRender(() => {
            trigger.openMenu();
        });
    }
}

const icons = [LucideEllipsisVertical, LucideSquareArrowUpRightExit, LucideTrash, LucideVolume2, LucideVolumeX];
const imports = [...icons, MatDivider, MatIconButton, MatMenu, MatMenuItem, MatMenuTrigger, MatTooltip, OpenAtOnceDirective];

const meta: Meta<MatMenu> = {
    title: 'Material/Menu',
    component: MatMenu,
    decorators: [moduleMetadata({ imports })]
};

export default meta;

type Story = StoryObj<MatMenu>;

const closed = {
    template: `
        <button matIconButton matTooltip="More about stærk" aria-label="More about stærk" type="button" [matMenuTriggerFor]="more">
            <svg lucideEllipsisVertical></svg>
        </button>
        <mat-menu #more aria-label="More about stærk">
            <button mat-menu-item type="button"><svg lucideVolume2 matMenuItemIcon size="20"></svg>Play</button>
            <a mat-menu-item href="https://en.wiktionary.org/wiki/stærk">
                <svg lucideSquareArrowUpRightExit matMenuItemIcon size="20"></svg>Open in Wiktionary
            </a>
            <mat-divider />
            <button mat-menu-item type="button"><svg lucideTrash matMenuItemIcon size="20"></svg>Remove</button>
        </mat-menu>`
};

export const Default: Story = { render: () => closed };

const open = {
    template: `
        <button matIconButton lhOpenAtOnce matTooltip="More about stærk" aria-label="More about stærk" type="button" [matMenuTriggerFor]="more">
            <svg lucideEllipsisVertical></svg>
        </button>
        <mat-menu #more aria-label="More about stærk">
            <button mat-menu-item type="button"><svg lucideVolume2 matMenuItemIcon size="20"></svg>Play</button>
            <a mat-menu-item href="https://en.wiktionary.org/wiki/stærk">
                <svg lucideSquareArrowUpRightExit matMenuItemIcon size="20"></svg>Open in Wiktionary
            </a>
            <mat-divider />
            <button mat-menu-item type="button"><svg lucideTrash matMenuItemIcon size="20"></svg>Remove</button>
        </mat-menu>`
};

export const Open: Story = { render: () => open };

const disabled = {
    template: `
        <button matIconButton lhOpenAtOnce matTooltip="More about stærk" aria-label="More about stærk" type="button" [matMenuTriggerFor]="more">
            <svg lucideEllipsisVertical></svg>
        </button>
        <mat-menu #more aria-label="More about stærk">
            <button mat-menu-item disabled type="button"><svg lucideVolumeX matMenuItemIcon size="20"></svg>Play</button>
            <a mat-menu-item href="https://en.wiktionary.org/wiki/stærk">
                <svg lucideSquareArrowUpRightExit matMenuItemIcon size="20"></svg>Open in Wiktionary
            </a>
            <mat-divider />
            <button mat-menu-item type="button"><svg lucideTrash matMenuItemIcon size="20"></svg>Remove</button>
        </mat-menu>`
};

export const Disabled: Story = { render: () => disabled };
