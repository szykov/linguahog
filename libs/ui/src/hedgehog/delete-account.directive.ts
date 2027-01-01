import { Directive, afterNextRender, inject } from '@angular/core';
import { MatDialog } from '@angular/material/dialog';

import { DeleteAccountDialogComponent } from './delete-account-dialog.component';

/** For the story On Dialog: opens the dialog as soon as the story shows, and again on a click. */
@Directive({ selector: '[lhDeleteAccount]', host: { '(click)': 'open()' } })
export class DeleteAccountDirective {
    private readonly dialog = inject(MatDialog);

    public constructor() {
        afterNextRender(() => {
            this.open();
        });
    }

    protected open(): void {
        this.dialog.open(DeleteAccountDialogComponent, { role: 'alertdialog', ariaDescribedBy: 'delete-account-text' });
    }
}
