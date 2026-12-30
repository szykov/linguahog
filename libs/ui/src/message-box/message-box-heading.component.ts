import { Component } from '@angular/core';

/** On the heading inside a message box. A component, because the styles of the box don't reach what is passed into it. */
@Component({
    selector: '[lhMessageBoxHeading]',
    template: '<ng-content />',
    styles: `
        :host {
            margin: 0;
            font: var(--mat-sys-title-medium);
            letter-spacing: var(--mat-sys-title-medium-tracking);
        }
    `
})
export class MessageBoxHeadingComponent {}
