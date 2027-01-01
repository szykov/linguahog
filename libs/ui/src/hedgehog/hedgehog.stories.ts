import { Component, ViewEncapsulation } from '@angular/core';
import { MatButton } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';

import type { Meta, StoryObj } from '@storybook/angular-vite';
import { moduleMetadata } from '@storybook/angular-vite';
import { expect, screen, waitFor, within } from 'storybook/test';

import { MessageBoxComponent } from '../message-box/message-box.component';
import { DeleteAccountDirective } from './delete-account.directive';
import { HedgehogComponent } from './hedgehog.component';

/** With `ShadowDom`, Angular puts the styles of the hedgehog into the shadow root, as on the word card. */
@Component({
    selector: 'lh-hedgehog-shadow-root-demo',
    imports: [HedgehogComponent],
    template: `<lh-hedgehog pose="small" />`,
    encapsulation: ViewEncapsulation.ShadowDom
})
class ShadowRootDemoComponent {}

const imports = [DeleteAccountDirective, HedgehogComponent, MatButton, MatCardModule, MessageBoxComponent, ShadowRootDemoComponent];

const meta: Meta<HedgehogComponent> = {
    title: 'Components/Hedgehog',
    component: HedgehogComponent,
    decorators: [moduleMetadata({ imports })]
};

export default meta;

type Story = StoryObj<HedgehogComponent>;

type Drawing = 'asleep' | 'awake';

const TRANSPARENT = 'rgba(0, 0, 0, 0)';

/** The drawings of one hedgehog that people can see. One is always in the markup but masked. */
const visibleDrawings = (hedgehog: Element | null | undefined): Drawing[] => {
    const drawings = Array.from(hedgehog?.querySelectorAll('.hedgehog__drawing') ?? []);
    const visible = drawings.filter((drawing) => !getComputedStyle(drawing).maskImage.includes(TRANSPARENT));

    return visible.map((drawing) => (drawing.matches('.hedgehog__only-dark') ? 'asleep' : 'awake'));
};

const small = { template: `<lh-hedgehog pose="small" />` };

export const Small: Story = { render: () => small };

const awake = {
    template: `
        <lh-hedgehog pose="small" />
        <lh-hedgehog pose="small" [awake]="true" />`
};

/** Two on one page, and only one has `awake`. */
export const Awake: Story = {
    render: () => awake,
    play: async ({ canvasElement, globals }) => {
        const [normal, alwaysAwake] = Array.from(canvasElement.querySelectorAll('lh-hedgehog'));

        await expect(visibleDrawings(normal)).toEqual([globals['colorScheme'] === 'dark' ? 'asleep' : 'awake']);
        await expect(visibleDrawings(alwaysAwake)).toEqual(['awake']);
    }
};

const leavesPerDrawing = (canvasElement: HTMLElement): number[] => {
    const drawings = Array.from(canvasElement.querySelectorAll('.hedgehog__drawing'));

    return drawings.map((drawing) => drawing.querySelectorAll('.hedgehog-leaves__blade').length);
};

/** Both drawings carry the same load. */
const expectLeaves = (count: number): NonNullable<Story['play']> => {
    return async ({ canvasElement }) => {
        await expect(leavesPerDrawing(canvasElement)).toEqual([count, count]);
    };
};

const noLeaves = {
    template: `
        <mat-card appearance="outlined">
            <mat-card-content>
                <lh-hedgehog pose="large" />
                0 of 100
            </mat-card-content>
        </mat-card>`
};

export const NoLeaves: Story = { render: () => noLeaves, play: expectLeaves(0) };

const oneLeaf = {
    template: `
        <mat-card appearance="outlined">
            <mat-card-content>
                <lh-hedgehog pose="large" [leaves]="1" />
                10 of 100
            </mat-card-content>
        </mat-card>`
};

export const OneLeaf: Story = { render: () => oneLeaf, play: expectLeaves(1) };

const sixLeaves = {
    template: `
        <mat-card appearance="outlined">
            <mat-card-content>
                <lh-hedgehog pose="large" [leaves]="6" />
                60 of 100
            </mat-card-content>
        </mat-card>`
};

export const SixLeaves: Story = { render: () => sixLeaves, play: expectLeaves(6) };

const tenLeaves = {
    template: `
        <mat-card appearance="outlined">
            <mat-card-content>
                <lh-hedgehog pose="large" [leaves]="10" />
                100 of 100
            </mat-card-content>
        </mat-card>`
};

export const TenLeaves: Story = { render: () => tenLeaves, play: expectLeaves(10) };

const outOfRange = {
    template: `
        <mat-card appearance="outlined">
            <mat-card-content>
                <lh-hedgehog pose="large" [leaves]="-1" />
                <lh-hedgehog pose="large" [leaves]="11" />
            </mat-card-content>
        </mat-card>`
};

/** Fewer than none is none, and more than ten is ten. */
export const OutOfRange: Story = {
    render: () => outOfRange,
    play: async ({ canvasElement }) => {
        await expect(leavesPerDrawing(canvasElement)).toEqual([0, 0, 10, 10]);
    }
};

const peeking = {
    template: `<lh-message-box>10 translations done, so I’m off for a nap. Come back tomorrow for more.</lh-message-box>`
};

/** The message box draws him itself. */
export const Peeking: Story = {
    render: () => peeking,
    play: async ({ canvas }) => {
        await expect(canvas.getByRole('status').querySelector('.hedgehog--peeking')).toBeVisible();
    }
};

const onDialog = {
    template: `<button lhDeleteAccount matButton class="lh-button--danger" type="button">Delete account</button>`
};

/** What people see just above the dialog: his spines, unless it cuts him off. */
const elementAboveDialog = (dialog: Element, hedgehog: Element): Element | null => {
    const { left, width } = hedgehog.getBoundingClientRect();

    return document.elementFromPoint(left + width / 2, dialog.getBoundingClientRect().top - 17);
};

/** He stands out above the dialog, and Enter doesn't delete by accident. */
export const OnDialog: Story = {
    render: () => onDialog,
    play: async () => {
        const dialog = await screen.findByRole('alertdialog', { name: 'Delete your account?' });
        const hedgehog = dialog.querySelector('lh-hedgehog');

        if (hedgehog === null) throw new Error('The hedgehog is not in the dialog.');

        await waitFor(async () => expect(elementAboveDialog(dialog, hedgehog)?.closest('lh-hedgehog')).toBe(hedgehog));
        // His paws lie on the dialog, so he doesn't float above it.
        await expect(hedgehog.getBoundingClientRect().bottom).toBeGreaterThan(dialog.getBoundingClientRect().top);
        await expect(within(dialog).getByRole('button', { name: 'Keep it' })).toHaveFocus();
    }
};

const shadowRoot = { template: `<lh-hedgehog-shadow-root-demo />` };

/** Light or dark comes from `color-scheme`, so he also follows a switch while he is shown. */
export const InShadowRoot: Story = {
    render: () => shadowRoot,
    play: async ({ canvasElement }) => {
        const host = canvasElement.querySelector<HTMLElement>('lh-hedgehog-shadow-root-demo');
        const hedgehog = host?.shadowRoot?.querySelector('lh-hedgehog');

        host?.style.setProperty('color-scheme', 'light');
        await expect(visibleDrawings(hedgehog)).toEqual(['awake']);
        host?.style.setProperty('color-scheme', 'dark');
        await expect(visibleDrawings(hedgehog)).toEqual(['asleep']);
        host?.style.removeProperty('color-scheme');
    }
};
