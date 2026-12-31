import { Component } from '@angular/core';
import { MatCard, MatCardContent } from '@angular/material/card';

/** What LinguaHog itself has to say: errors, limits, and invitations to sign in. `message-box.mdx` says when to use it. */
@Component({
    selector: 'lh-message-box',
    imports: [MatCard, MatCardContent],
    templateUrl: './message-box.component.html',
    styleUrl: './message-box.component.scss',
    host: { role: 'status' }
})
export class MessageBoxComponent {}
