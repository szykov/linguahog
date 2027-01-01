import { Component, input } from '@angular/core';
import { MatToolbar } from '@angular/material/toolbar';

import { LogoComponent } from '../logo/logo.component';

/** The top of a page: the logo, the links to the pages and the account button. `page-toolbar.mdx` says how to fill it. */
@Component({
    selector: 'lh-page-toolbar',
    imports: [LogoComponent, MatToolbar],
    templateUrl: './page-toolbar.component.html',
    styleUrl: './page-toolbar.component.scss'
})
export class PageToolbarComponent {
    /** What screen readers call the group of links. */
    public readonly label = input.required<string>();
}
