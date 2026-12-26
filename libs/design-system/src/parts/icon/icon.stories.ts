import { MatButton, MatIconButton } from '@angular/material/button';
import { MatChipsModule } from '@angular/material/chips';
import { MatListModule } from '@angular/material/list';

import type { Meta, StoryObj } from '@storybook/angular-vite';
import { moduleMetadata } from '@storybook/angular-vite';
import { expect } from 'storybook/test';

import type { IconName, IconSize } from './common/icon.type';
import { IconComponent } from './icon.component';
import { boxOf, distanceBetween, find, gapBetween } from './measure';

const imports = [IconComponent, MatButton, MatIconButton, MatChipsModule, MatListModule];

const meta: Meta<IconComponent> = {
    title: 'Parts/Icon',
    component: IconComponent,
    decorators: [moduleMetadata({ imports })]
};

export default meta;

type Story = StoryObj<IconComponent>;

// A record, so the type check fails when a new icon is missing here. In the order of the canvas.
const drawn: Record<IconName, true> = {
    play: true,
    save: true,
    search: true,
    close: true,
    more: true,
    remove: true,
    settings: true,
    languages: true,
    'open-page': true
};
const iconNames = Object.keys(drawn);
const iconSizes: IconSize[] = [16, 20, 24];

const show = (template: string): NonNullable<Story['render']> => {
    const story = { template };

    return () => story;
};

/** Every icon, in every size. */
export const AllIcons: Story = {
    render: () => {
        const props = { iconNames, iconSizes };
        const template = `
            <div style="display: grid; grid-template-columns: repeat(3, 160px); gap: 24px; font: 14px/20px system-ui">
                @for (name of iconNames; track name) {
                    <div style="display: grid; justify-items: center; gap: 8px">
                        <div style="display: flex; align-items: center; gap: 16px">
                            @for (size of iconSizes; track size) {
                                <lh-icon [name]="name" [size]="size" />
                            }
                        </div>
                        {{ name }}
                    </div>
                }
            </div>`;
        const story = { props, template };

        return story;
    },
    play: async ({ canvas, canvasElement }) => {
        const elements = Array.from(canvasElement.querySelectorAll('lh-icon'));
        const widths = elements.map((element) => boxOf(element).width);

        await expect(widths).toEqual(iconNames.flatMap(() => iconSizes));

        for (const name of iconNames) {
            await expect(canvas.getByText(name)).toBeVisible();
        }

        for (const icon of elements) {
            await expect(icon).toHaveAttribute('aria-hidden', 'true');
            await expect(icon.querySelector('path, circle')).not.toBeNull();
        }
    }
};

/** Alone in an icon button. The drawing stays in the middle, also when it is smaller than Material's 24 px. */
export const InIconButtons: Story = {
    render: show(`
            <button matIconButton type="button" aria-label="Play"><lh-icon name="play" /></button>
            <button matIconButton type="button" aria-label="Save"><lh-icon name="save" [size]="20" /></button>
            <button matIconButton type="button" aria-label="Close"><lh-icon name="close" [size]="16" /></button>
            <a matIconButton href="#languages" aria-label="Languages"><lh-icon name="languages" [size]="20" /></a>`),
    play: async ({ canvasElement }) => {
        const buttons = Array.from(canvasElement.querySelectorAll('[matIconButton]'));
        const drawings = buttons.map((button) => boxOf(find(button, 'svg')));

        await expect(drawings.map(({ width }) => width)).toEqual([24, 20, 16, 20]);
        // Buttons side by side stay level, whatever the size of their icons.
        await expect(new Set(buttons.map((button) => boxOf(button).y)).size).toBe(1);

        for (const button of buttons) {
            await expect(distanceBetween(find(button, 'svg'), button)).toBeLessThan(0.1);
        }
    }
};

/** Beside the text of a button, before or after it. */
export const InButtons: Story = {
    render: show(`
            <div style="display: flex; gap: 8px">
                <button matButton="outlined" type="button"><lh-icon matButtonIcon name="save" [size]="20" />Save</button>
                <button matButton="filled" type="button">
                    Open <lh-icon matButtonIcon iconPositionEnd name="open-page" [size]="20" />
                </button>
            </div>`),
    play: async ({ canvas }) => {
        const before = canvas.getByRole('button', { name: 'Save' });
        const after = canvas.getByRole('button', { name: 'Open' });

        for (const button of [before, after]) {
            const icon = find(button, 'svg');

            await expect(boxOf(icon).width).toBe(20);
            await expect(boxOf(icon).y).toBeCloseTo(boxOf(button).y, 1);
            await expect(getComputedStyle(icon).stroke).toBe(getComputedStyle(button).color);
        }

        await expect(gapBetween(find(before, 'svg'), find(before, '.mdc-button__label'))).toBeCloseTo(8, 1);
        await expect(gapBetween(find(after, '.mdc-button__label'), find(after, 'svg'))).toBeCloseTo(8, 1);
    }
};

/** At the start of a chip, and in its remove button. */
export const InChips: Story = {
    render: show(`
            <mat-chip-set aria-label="Languages">
                <mat-chip><lh-icon matChipAvatar name="languages" [size]="16" />Danish</mat-chip>
                <mat-chip>
                    German
                    <button matChipRemove type="button" aria-label="Remove German"><lh-icon name="close" [size]="16" /></button>
                </mat-chip>
            </mat-chip-set>`),
    play: async ({ canvasElement }) => {
        const chips = Array.from(canvasElement.querySelectorAll('mat-chip'));

        await expect(chips).toHaveLength(2);

        for (const chip of chips) {
            const icon = boxOf(find(chip, 'lh-icon svg'));

            await expect(icon.width).toBe(16);
            await expect(icon.y).toBeCloseTo(boxOf(chip).y, 1);
        }

        const remove = find(canvasElement, '[matChipRemove]');

        await expect(distanceBetween(find(remove, 'svg'), remove)).toBeLessThan(0.1);
    }
};

/** At the start of a list row, and in a button at its end. */
export const InListRows: Story = {
    render: show(`
            <mat-list style="max-width: 360px">
                <mat-list-item>
                    <lh-icon matListItemIcon name="languages" />
                    <span matListItemTitle>Languages</span>
                    <button matListItemMeta matIconButton type="button" aria-label="More about languages">
                        <lh-icon name="more" [size]="20" />
                    </button>
                </mat-list-item>
                <mat-list-item>
                    <lh-icon matListItemIcon name="play" [size]="20" />
                    <span matListItemTitle>Voice</span>
                </mat-list-item>
            </mat-list>`),
    play: async ({ canvasElement }) => {
        const rows = Array.from(canvasElement.querySelectorAll('mat-list-item'));
        const icons = rows.map((row) => boxOf(find(row, '[matListItemIcon] svg')));

        await expect(icons.map(({ width }) => width)).toEqual([24, 20]);
        // A smaller icon still lines up with the others.
        await expect(icons[1]?.x).toBeCloseTo(icons[0]?.x ?? 0, 1);

        for (const [index, row] of rows.entries()) {
            await expect(icons[index]?.y).toBeCloseTo(boxOf(row).y, 1);
        }
    }
};
