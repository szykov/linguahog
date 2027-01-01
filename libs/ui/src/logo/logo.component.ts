import { Component, input } from '@angular/core';

/** `large` is for the toolbar of pages, `small` for the foot of the word card. */
type LogoSize = 'large' | 'small';

/** Our logo: the name, with "Hog" on a green block. `logo.mdx` says when to use it. */
@Component({
    selector: 'lh-logo',
    templateUrl: './logo.component.svg',
    styleUrl: './logo.component.scss',
    host: { class: 'logo', '[class.logo--small]': "size() === 'small'" }
})
export class LogoComponent {
    public readonly size = input.required<LogoSize>();
}
