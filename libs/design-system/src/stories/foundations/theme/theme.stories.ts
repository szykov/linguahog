import { ChangeDetectionStrategy, Component, ViewEncapsulation, afterNextRender, viewChild } from '@angular/core';
import { MatButton, MatIconButton } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { MatCheckbox } from '@angular/material/checkbox';
import { MatChipsModule } from '@angular/material/chips';
import { MatMenuModule, MatMenuTrigger } from '@angular/material/menu';

import { LucideVolume2 } from '@lucide/angular';
import type { Meta, StoryObj } from '@storybook/angular-vite';
import { moduleMetadata } from '@storybook/angular-vite';

/** With `ShadowDom`, Angular puts the styles of Material's components into the shadow root too. */
@Component({
    selector: 'lh-shadow-root-demo',
    imports: [MatButton, MatCardModule, MatCheckbox, MatChipsModule, MatIconButton, LucideVolume2],
    template: `
        <mat-card>
            <mat-card-content>
                <h1>stærk</h1>
                <h2>strong, spicy</h2>
                <p>From <a class="lh-link" href="https://en.wiktionary.org">Wiktionary</a></p>
                <mat-chip-listbox aria-label="Kind of word">
                    <mat-chip-option selected>Adjective</mat-chip-option>
                    <mat-chip-option>Noun</mat-chip-option>
                </mat-chip-listbox>
                <mat-checkbox checked>Underline this word</mat-checkbox>
            </mat-card-content>
            <mat-card-actions class="row">
                <button matButton="filled" type="button">Continue</button>
                <button matButton="outlined" type="button">Not now</button>
                <button aria-label="Play" matIconButton type="button"><svg lucideVolume2></svg></button>
            </mat-card-actions>
        </mat-card>
    `,
    styleUrl: './theme.scss',
    encapsulation: ViewEncapsulation.ShadowDom,
    changeDetection: ChangeDetectionStrategy.OnPush
})
class ShadowRootDemoComponent {}

/** Opens its menu at once, so the story shows it. */
@Component({
    selector: 'lh-open-menu-demo',
    imports: [MatButton, MatMenuModule],
    template: `
        <button [matMenuTriggerFor]="menu" matButton="outlined" type="button">More</button>
        <mat-menu #menu="matMenu">
            <button mat-menu-item type="button">Play</button>
            <button mat-menu-item type="button">Save word</button>
            <button disabled mat-menu-item type="button">Remove word</button>
        </mat-menu>
    `,
    changeDetection: ChangeDetectionStrategy.OnPush
})
class OpenMenuDemoComponent {
    private readonly trigger = viewChild.required(MatMenuTrigger);

    public constructor() {
        afterNextRender(() => {
            this.trigger().openMenu();
        });
    }
}

const imports = [OpenMenuDemoComponent, ShadowRootDemoComponent];

const meta: Meta = { title: 'Foundations/Theme', decorators: [moduleMetadata({ imports })] };

export default meta;

const inShadowRoot: StoryObj = {
    // The toolbar and the tests change only the page, so hand both settings on.
    render: (_args, { globals }) => {
        const colorScheme: unknown = globals['colorScheme'];
        const theme: unknown = globals['theme'];
        const props = { colorScheme, theme };
        const template = `<lh-shadow-root-demo [attr.data-lh-theme]="theme" [style.color-scheme]="colorScheme" />`;
        const content = { template, props };

        return content;
    }
};

/** The theme on `:host`, as on the word card. The toolbar decides which one. */
export const InShadowRoot: StoryObj = { ...inShadowRoot };

const plainTheme = { theme: 'plain' };

/** Always plain, so the tests see that theme too. They run every other story with brand. */
export const PlainInShadowRoot: StoryObj = { ...inShadowRoot, globals: plainTheme };

const menuContent = { template: '<lh-open-menu-demo />' };

/** The menu opens at the end of the page, so it has our colours only if the theme is on the root element. */
export const OpenMenu: StoryObj = { render: () => menuContent };
