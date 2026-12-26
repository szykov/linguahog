import { MatButton, MatIconButton } from '@angular/material/button';
import { MatChipsModule } from '@angular/material/chips';
import { MatListModule } from '@angular/material/list';

import type { Meta, StoryObj } from '@storybook/angular-vite';
import { moduleMetadata } from '@storybook/angular-vite';
import { expect } from 'storybook/test';

import type { IconSize } from './common/icon.type';
import { iconNames } from './icon-names';
import { IconComponent } from './icon.component';
import { all, find, gapBetween, middleOf, widthOf } from './measure';

type Story = StoryObj<IconComponent>;
type Play = NonNullable<Story['play']>;

const imports = [IconComponent, MatButton, MatIconButton, MatChipsModule, MatListModule];

const meta: Meta<IconComponent> = {
    title: 'Parts/Icon',
    component: IconComponent,
    decorators: [moduleMetadata({ imports })]
};

export default meta;

const sizes: IconSize[] = [16, 20, 24];

/** The template is also the code people copy from the docs page. */
const show = (code: string, play: Play): Story => {
    const source = { code };
    const docs = { source };
    const parameters = { docs };
    const content = { template: code };
    const story: Story = { parameters, render: () => content, play };

    return story;
};

const allIconsTemplate = `
    <div style="display: grid; grid-template-columns: repeat(auto-fill, minmax(136px, 1fr)); gap: 24px 16px">
        @for (name of names; track name) {
            <div style="display: grid; justify-items: center; gap: 8px">
                <div style="display: flex; align-items: center; gap: 16px">
                    @for (size of sizes; track size) {
                        <lh-icon [name]="name" [size]="size" />
                    }
                </div>
                <code>{{ name }}</code>
            </div>
        }
    </div>`;
const allIconsProps = { names: iconNames, sizes };
const allIconsStory = { template: allIconsTemplate, props: allIconsProps };

/** Every icon, in every size. */
export const AllIcons: Story = {
    render: () => allIconsStory,
    play: async ({ canvas, canvasElement }) => {
        const icons = all(canvasElement, 'lh-icon');

        await expect(icons.map((icon) => widthOf(find(icon, 'svg')))).toEqual(iconNames.flatMap(() => sizes));

        for (const name of iconNames) {
            await expect(canvas.getByText(name)).toBeVisible();
        }

        for (const icon of icons) {
            await expect(icon).toHaveAttribute('aria-hidden', 'true');
            await expect(find(icon, 'svg').childElementCount).toBeGreaterThan(0);
        }
    }
};

/** Alone in an icon button. It stays in the middle, also when it is smaller than Material's 24 px. */
export const InIconButtons: Story = show(
    `
<button matIconButton type="button" aria-label="Play"><lh-icon name="play" /></button>
<button matIconButton type="button" aria-label="Remove from saved words"><lh-icon name="save-filled" [size]="20" /></button>
<button matIconButton type="button" aria-label="Close"><lh-icon name="close" [size]="16" /></button>
<a matIconButton href="#settings" aria-label="Settings"><lh-icon name="settings" [size]="20" /></a>`,
    async ({ canvasElement }) => {
        const buttons = all(canvasElement, '[matIconButton]');

        await expect(buttons.map((button) => widthOf(find(button, 'svg')))).toEqual([24, 20, 16, 20]);
        // Buttons side by side stay level, whatever the size of their icons.
        await expect(new Set(buttons.map((button) => middleOf(button).y)).size).toBe(1);

        for (const button of buttons) {
            const icon = middleOf(find(button, 'svg'));

            await expect(icon.x).toBeCloseTo(middleOf(button).x, 1);
            await expect(icon.y).toBeCloseTo(middleOf(button).y, 1);
        }
    }
);

/** Beside the text of a button, before or after it. */
export const InButtons: Story = show(
    `
<div style="display: flex; gap: 8px">
    <button matButton="outlined" type="button">
        <lh-icon matButtonIcon name="add" [size]="20" />Add a language
    </button>
    <button matButton="filled" type="button">
        Continue<lh-icon matButtonIcon iconPositionEnd name="chevron-right" [size]="20" />
    </button>
</div>`,
    async ({ canvas }) => {
        const before = canvas.getByRole('button', { name: 'Add a language' });
        const after = canvas.getByRole('button', { name: 'Continue' });

        for (const button of [before, after]) {
            const icon = find(button, 'svg');

            await expect(widthOf(icon)).toBe(20);
            await expect(middleOf(icon).y).toBeCloseTo(middleOf(button).y, 1);
            await expect(getComputedStyle(icon).stroke).toBe(getComputedStyle(button).color);
        }

        await expect(gapBetween(find(before, 'svg'), find(before, '.mdc-button__label'))).toBeCloseTo(8, 1);
        await expect(gapBetween(find(after, '.mdc-button__label'), find(after, 'svg'))).toBeCloseTo(8, 1);
    }
);

/** At the start of a chip, and in its remove button. */
export const InChips: Story = show(
    `
<mat-chip-set aria-label="Languages">
    <mat-chip><lh-icon matChipAvatar name="languages" [size]="16" />Danish</mat-chip>
    <mat-chip>
        German
        <button matChipRemove type="button" aria-label="Remove German"><lh-icon name="close" [size]="16" /></button>
    </mat-chip>
</mat-chip-set>`,
    async ({ canvasElement }) => {
        const chips = all(canvasElement, 'mat-chip');

        await expect(chips).toHaveLength(2);

        for (const chip of chips) {
            const icon = find(chip, 'lh-icon svg');

            await expect(widthOf(icon)).toBe(16);
            await expect(middleOf(icon).y).toBeCloseTo(middleOf(chip).y, 1);
        }

        const remove = find(canvasElement, '[matChipRemove]');

        await expect(middleOf(find(remove, 'svg')).x).toBeCloseTo(middleOf(remove).x, 1);
    }
);

/** At the start and at the end of a list row. */
export const InListRows: Story = show(
    `
<mat-list>
    <mat-list-item>
        <lh-icon matListItemIcon name="languages" />
        <span matListItemTitle>Languages</span>
        <lh-icon matListItemMeta name="chevron-right" [size]="20" />
    </mat-list-item>
    <mat-list-item>
        <lh-icon matListItemIcon name="appearance" [size]="20" />
        <span matListItemTitle>Appearance</span>
        <lh-icon matListItemMeta name="chevron-right" [size]="20" />
    </mat-list-item>
</mat-list>`,
    async ({ canvasElement }) => {
        const rows = all(canvasElement, 'mat-list-item');
        const starts = rows.map((row) => find(row, '[matListItemIcon] svg'));
        const ends = rows.map((row) => find(row, '[matListItemMeta] svg'));

        await expect(starts.map(widthOf)).toEqual([24, 20]);
        await expect(ends.map(widthOf)).toEqual([20, 20]);
        // A smaller icon still lines up with the others.
        await expect(new Set(starts.map((icon) => middleOf(icon).x)).size).toBe(1);

        for (const [index, row] of rows.entries()) {
            for (const icon of [starts[index], ends[index]]) {
                await expect(icon && middleOf(icon).y).toBeCloseTo(middleOf(row).y, 1);
            }
        }
    }
);
