import { Component, input } from '@angular/core';

import { HedgehogLeavesComponent } from './hedgehog-leaves.component';

/** `small` is for the word card, `large` for pages, and `peeking` for the top edge of a message box or dialog. */
type HedgehogPose = 'large' | 'peeking' | 'small';

/** Our hedgehog, awake in light and asleep in dark. `hedgehog.mdx` says when to use which pose. */
@Component({
    selector: 'lh-hedgehog',
    imports: [HedgehogLeavesComponent],
    templateUrl: './hedgehog.component.html',
    styleUrl: './hedgehog.component.scss'
})
export class HedgehogComponent {
    public readonly pose = input.required<HedgehogPose>();

    /** How many leaves he carries, 0 to 10: one for every ten saved words. Only for `large`. */
    public readonly leaves = input(0);

    /** Keeps him awake in dark too, while a message is open. `peeking` is always awake. */
    public readonly awake = input(false);
}
