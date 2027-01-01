import { Directive, afterNextRender, booleanAttribute, inject, input } from '@angular/core';
import { MatButton } from '@angular/material/button';
import { MatSnackBar, MatSnackBarContainer } from '@angular/material/snack-bar';

import type { Meta, StoryObj } from '@storybook/angular-vite';
import { moduleMetadata } from '@storybook/angular-vite';

/** Opens a snack bar on a click, and with `openAtOnce` also as soon as the story shows. */
@Directive({ selector: '[lhSnackBarTrigger]', host: { '(click)': 'open()' } })
class SnackBarTriggerDirective {
    private readonly snackBar = inject(MatSnackBar);

    public readonly openAtOnce = input(false, { transform: booleanAttribute });

    public constructor() {
        afterNextRender(() => {
            if (this.openAtOnce()) this.open();
        });
    }

    protected open(): void {
        this.snackBar.open('Removed “stærk”', 'Undo');
    }
}

const imports = [MatButton, SnackBarTriggerDirective];

const meta: Meta<MatSnackBarContainer> = {
    title: 'Material/Snack bar',
    component: MatSnackBarContainer,
    decorators: [moduleMetadata({ imports })]
};

export default meta;

type Story = StoryObj<MatSnackBarContainer>;

const snackBar = {
    template: `<button matButton="outlined" lhSnackBarTrigger type="button">Remove word</button>`
};

export const Default: Story = { render: () => snackBar };

const open = {
    template: `<button matButton="outlined" lhSnackBarTrigger openAtOnce type="button">Remove word</button>`
};

// Material hides a new snack bar from screen readers for 150 ms and then announces it. The check runs in between and would report
// the button. The other rules stay on.
const isNotAnnouncedYet = { id: 'aria-hidden-focus', enabled: false };
const config = { rules: [isNotAnnouncedYet] };
const a11y = { config };
const parameters = { a11y };

export const Open: Story = { render: () => open, parameters };
