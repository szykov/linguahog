import { Component, input } from '@angular/core';

/** What LinguaHog itself has to say: errors, limits, and invitations to sign in. `message-box.mdx` says when to use it. */
@Component({
    selector: 'lh-message-box',
    templateUrl: './message-box.component.html',
    styleUrl: './message-box.component.scss',
    host: { role: 'status' }
})
export class MessageBoxComponent {
    public readonly heading = input<string>();
    public readonly headingLevel = input<2 | 3 | 4 | 5 | 6>(2);
}
