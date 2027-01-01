import { Component } from '@angular/core';
import { MatButton } from '@angular/material/button';
import { MatDialogActions, MatDialogClose, MatDialogContent, MatDialogTitle } from '@angular/material/dialog';

import { HedgehogComponent } from './hedgehog.component';

/** The example of a dialog on the Hedgehog page. */
@Component({
    selector: 'lh-delete-account-dialog',
    imports: [HedgehogComponent, MatButton, MatDialogActions, MatDialogClose, MatDialogContent, MatDialogTitle],
    templateUrl: './delete-account-dialog.component.html',
    styleUrl: './delete-account-dialog.component.scss'
})
export class DeleteAccountDialogComponent {}
