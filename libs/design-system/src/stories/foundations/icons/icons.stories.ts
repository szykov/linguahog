import { MatButton, MatIconButton } from '@angular/material/button';
import { MatChipsModule } from '@angular/material/chips';
import { MatListModule } from '@angular/material/list';

import * as lucide from '@lucide/angular';
import type { Meta, StoryObj } from '@storybook/angular-vite';
import { moduleMetadata } from '@storybook/angular-vite';
import { expect } from 'storybook/test';

const icons = [
    lucide.LucideDynamicIcon,
    lucide.LucideVolume2,
    lucide.LucideBookmark,
    lucide.LucideChevronRight,
    lucide.LucideGlobe,
    lucide.LucidePlus,
    lucide.LucideSun,
    lucide.LucideX
];
const imports = [MatButton, MatIconButton, MatChipsModule, MatListModule, ...icons];

const meta: Meta = { title: 'Foundations/Icons', decorators: [moduleMetadata({ imports })] };

export default meta;

const show = (code: string, props: Record<string, unknown> = {}): StoryObj => {
    const source = { code };
    const docs = { source };
    const parameters = { docs };
    const content = { template: code, props };
    const story: StoryObj = { parameters, render: () => content };

    return story;
};

const find = (root: Element, selector: string): DOMRect => {
    const element = root.querySelector(selector);

    if (!element) throw new Error(`Nothing matches ${selector}`);

    return element.getBoundingClientRect();
};

const used = [
    { name: 'lucideVolume2', icon: lucide.LucideVolume2 },
    { name: 'lucideVolumeX', icon: lucide.LucideVolumeX },
    { name: 'lucideBookmark', icon: lucide.LucideBookmark },
    { name: 'lucideTrash', icon: lucide.LucideTrash },
    { name: 'lucideX', icon: lucide.LucideX },
    { name: 'lucidePlus', icon: lucide.LucidePlus },
    { name: 'lucideCheck', icon: lucide.LucideCheck },
    { name: 'lucideMinus', icon: lucide.LucideMinus },
    { name: 'lucideGlobe', icon: lucide.LucideGlobe },
    { name: 'lucideChevronRight', icon: lucide.LucideChevronRight },
    { name: 'lucideChevronLeft', icon: lucide.LucideChevronLeft },
    { name: 'lucideChevronDown', icon: lucide.LucideChevronDown },
    { name: 'lucideSun', icon: lucide.LucideSun },
    { name: 'lucideArrowUp', icon: lucide.LucideArrowUp },
    { name: 'lucideEllipsisVertical', icon: lucide.LucideEllipsisVertical },
    { name: 'lucideSearch', icon: lucide.LucideSearch },
    { name: 'lucideSettings', icon: lucide.LucideSettings },
    { name: 'lucideSquareArrowUpRightExit', icon: lucide.LucideSquareArrowUpRightExit },
    { name: 'lucideCircleExclamationPoint', icon: lucide.LucideCircleExclamationPoint },
    { name: 'lucideUser', icon: lucide.LucideUser },
    { name: 'lucideCalendar', icon: lucide.LucideCalendar },
    { name: 'lucideClock', icon: lucide.LucideClock }
];

/** The icons the design uses. */
export const InUse: StoryObj = show(
    `
<div style="display: grid; grid-template-columns: repeat(auto-fill, minmax(232px, 1fr)); gap: 24px 16px">
    @for (entry of used; track entry.name) {
        <div style="display: grid; justify-items: center; gap: 8px">
            <svg [lucideIcon]="entry.icon"></svg>
            <code>{{ entry.name }}</code>
        </div>
    }
</div>`,
    { used }
);

export const InIconButtons: StoryObj = show(`
<button matIconButton type="button" aria-label="Play"><svg lucideVolume2></svg></button>
<button matIconButton type="button" aria-label="Save"><svg lucideBookmark></svg></button>
<button matIconButton type="button" aria-label="Remove from saved words"><svg lucideBookmark fill="currentColor"></svg></button>
<button matIconButton type="button" aria-label="Close"><svg lucideX></svg></button>`);

export const InButtons: StoryObj = show(`
<div style="display: flex; gap: 8px">
    <button matButton="outlined" type="button"><svg lucidePlus matButtonIcon size="20"></svg>Add a language</button>
    <button matButton="filled" type="button">
        Continue<svg lucideChevronRight matButtonIcon iconPositionEnd size="20"></svg>
    </button>
</div>`);

InButtons.play = async ({ canvas }): Promise<void> => {
    const before = canvas.getByRole('button', { name: 'Add a language' });
    const after = canvas.getByRole('button', { name: 'Continue' });
    const label = '.mdc-button__label';

    await expect(find(before, label).left - find(before, 'svg').right).toBeCloseTo(8, 1);
    await expect(find(after, 'svg').left - find(after, label).right).toBeCloseTo(8, 1);
};

export const InChips: StoryObj = show(`
<mat-chip-set aria-label="Languages">
    <mat-chip><span matChipAvatar aria-hidden="true"><svg lucideGlobe size="16"></svg></span>Danish</mat-chip>
    <mat-chip>
        German
        <button matChipRemove type="button" aria-label="Remove German"><svg lucideX size="16"></svg></button>
    </mat-chip>
</mat-chip-set>`);

InChips.play = async ({ canvasElement }): Promise<void> => {
    const chip = find(canvasElement, 'mat-chip');
    const icon = find(canvasElement, '[matChipAvatar] svg');

    await expect(icon.top + icon.height / 2).toBeCloseTo(chip.top + chip.height / 2, 1);
};

export const InListRows: StoryObj = show(`
<mat-list>
    <mat-list-item>
        <span matListItemIcon><svg lucideGlobe></svg></span>
        <span matListItemTitle>Languages</span>
        <span matListItemMeta><svg lucideChevronRight size="20"></svg></span>
    </mat-list-item>
    <mat-list-item>
        <span matListItemIcon><svg lucideSun></svg></span>
        <span matListItemTitle>Appearance</span>
        <span matListItemMeta><svg lucideChevronRight size="20"></svg></span>
    </mat-list-item>
</mat-list>`);

InListRows.play = async ({ canvasElement }): Promise<void> => {
    const row = find(canvasElement, 'mat-list-item');

    for (const icon of canvasElement.querySelectorAll('mat-list-item:first-child svg')) {
        const { top, height } = icon.getBoundingClientRect();

        await expect(top + height / 2).toBeCloseTo(row.top + row.height / 2, 1);
        // Material fills a drawing that has its attribute itself.
        await expect(getComputedStyle(icon).fill).toBe('none');
    }
};
