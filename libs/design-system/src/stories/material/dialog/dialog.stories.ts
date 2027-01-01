import type { TemplateRef } from '@angular/core';
import { Directive, afterNextRender, booleanAttribute, inject, input } from '@angular/core';
import { MatButton } from '@angular/material/button';
import {
    MatDialog,
    MatDialogActions,
    MatDialogClose,
    MatDialogContainer,
    MatDialogContent,
    MatDialogTitle
} from '@angular/material/dialog';

import type { Meta, StoryObj } from '@storybook/angular-vite';
import { moduleMetadata } from '@storybook/angular-vite';

/** Opens a dialog on a click, and with `openAtOnce` also as soon as the story shows. */
@Directive({ selector: '[lhDialogTrigger]', host: { '(click)': 'open()' } })
class DialogTriggerDirective {
    private readonly dialog = inject(MatDialog);

    public readonly lhDialogTrigger = input.required<TemplateRef<unknown>>();
    public readonly openAtOnce = input(false, { transform: booleanAttribute });

    public constructor() {
        afterNextRender(() => {
            if (this.openAtOnce()) this.open();
        });
    }

    protected open(): void {
        this.dialog.open(this.lhDialogTrigger(), { role: 'alertdialog', ariaDescribedBy: 'consequences' });
    }
}

const imports = [DialogTriggerDirective, MatButton, MatDialogActions, MatDialogClose, MatDialogContent, MatDialogTitle];

const meta: Meta<MatDialogContainer> = {
    title: 'Material/Dialog',
    component: MatDialogContainer,
    decorators: [moduleMetadata({ imports })]
};

export default meta;

type Story = StoryObj<MatDialogContainer>;

const dialog = {
    template: `
        <button matButton [lhDialogTrigger]="question" class="lh-button--danger" type="button">Delete account</button>
        <ng-template #question>
            <h2 matDialogTitle>Delete your account?</h2>
            <mat-dialog-content id="consequences">Your saved words go with it. This can’t be undone.</mat-dialog-content>
            <mat-dialog-actions>
                <button matButton matDialogClose cdkFocusInitial type="button">Keep it</button>
                <button matButton="filled" matDialogClose class="lh-button--danger" type="button">Delete account</button>
            </mat-dialog-actions>
        </ng-template>`
};

export const Default: Story = { render: () => dialog };

const open = {
    template: `
        <button matButton [lhDialogTrigger]="question" openAtOnce class="lh-button--danger" type="button">Delete account</button>
        <ng-template #question>
            <h2 matDialogTitle>Delete your account?</h2>
            <mat-dialog-content id="consequences">Your saved words go with it. This can’t be undone.</mat-dialog-content>
            <mat-dialog-actions>
                <button matButton matDialogClose cdkFocusInitial type="button">Keep it</button>
                <button matButton="filled" matDialogClose class="lh-button--danger" type="button">Delete account</button>
            </mat-dialog-actions>
        </ng-template>`
};

export const Open: Story = { render: () => open };
