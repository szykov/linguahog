import { Component } from '@angular/core';

/** On the heading inside a message box. A component, because the styles of the box don't reach what is passed into it. */
@Component({
    selector: '[lhMessageBoxHeading]',
    template: '<ng-content />',
    styleUrl: './message-box-heading.component.scss'
})
export class MessageBoxHeadingComponent {}
